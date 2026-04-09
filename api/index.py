from fastapi import FastAPI, Depends, HTTPException, status, Request
from fastapi.responses import JSONResponse
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi_clerk_auth import (
    ClerkConfig,
    ClerkHTTPBearer,
    HTTPAuthorizationCredentials,
)
from fastapi_throttle import RateLimiter
from pydantic import BaseModel, Field
from typing import Literal, List
from openai import OpenAI
from dotenv import load_dotenv
import uvicorn
import os

load_dotenv()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["POST", "OPTIONS"],
    allow_headers=["*"],
)

limiter = RateLimiter(times=5, seconds=60)

@app.exception_handler(status.HTTP_429_TOO_MANY_REQUESTS)
async def custom_throttle_handler(request: Request, exc: Exception):
    return JSONResponse(
        status_code=status.HTTP_429_TOO_MANY_REQUESTS,
        content={
            "detail": {
                "error": "rate_limit_reached",
                "message": "Too many requests. Please wait 60 seconds.",
                "required": "10 requests per minute",
            }
        },
    )
    
@app.exception_handler(RequestValidationError)
async def validation_exception_handler(request: Request, exc: RequestValidationError):
    return JSONResponse(
        status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
        content={
            "detail": {
                "error": "prompt_too_long",
                "message": "The prompt is too long. Maximum 100 characters allowed.",
                "required": "prompt must be no more than 100 characters",
            }
        },
    )

clerk_config = ClerkConfig(jwks_url=os.getenv("CLERK_JWKS_URL"))
clerk_guard = ClerkHTTPBearer(config=clerk_config)


class Prompt(BaseModel):
    image: str = Field(
        description="URL of the image from https://lh3.googleusercontent.com/aida-public/"
    )
    name: str = Field(
        description="Name of the prompt, this should be a fancy description"
    )
    description: str = Field(description="A short description of the prompt")
    content: str = Field(
        description="The actual prompt. This should be 250 words or more"
    )
    tokens: str = Field(
        description="An estimate of the tokens required for the prompt in a formatted string, i.e 8.4K"
    )
    type: str = Field(description="Type of the prompt")
    price: int = Field(description="Price of the prompt")


class PromptList(BaseModel):
    items: List[Prompt]


class GeneratorRequest(BaseModel):
    type: Literal["text", "image", "video"]
    prompt: str = Field(max_length=100)


@app.post("/api")
def generate(
    request: GeneratorRequest,
    creds: HTTPAuthorizationCredentials = Depends(clerk_guard),
    dependencies=[Depends(limiter)]
):
    user_id = creds.decoded.get("sub")
    print(f"Request from Clerk User: {user_id}")
    features = creds.decoded.get("fea", "")
    features = [
        f.replace("u:", "").replace("_prompts", "") for f in features.split(",")
    ]

    if request.type not in features:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail={
                "error": "feature_locked",
                "message": f"You do not have access to {request.type} generation.",
                "required": request.type,
            },
        )

    client = OpenAI()

    type_context = {
        "text": "creative writing assistants and LLM personas",
        "image": "hyper-realistic art engines and architectural visualization tools",
        "video": "cinematic motion generators and AI animation workflows",
    }

    system_prompt = f"""
    You are a professional prompt engineer. Generate 10 unique AI prompts for type: {
        type_context[request.type]
    }, DO NOT GENERATE ANY PROMPT OTHER THAN THOSE INTENDED FOR GENERATING {
        type_context[request.type]
    } types.
    You must respond ONLY with a JSON array of objects.
    For the image key use good looking images from the web, https://picsum.photos/1200/800?blur=1&random=1&t=... then add t as a valid UTC timestamp multiplied by position in the array is a good option if you use it alter it's  1200 x 800 dimensions and the random number, note that these
    images must be valid and capable of rendering on the web, you can search for some random images on the web.
    Each object must follow this exact schema:
    {{
      "image": "string (URL)",
      "name": "string",
      "description": "string",
      "content": "string",
      "tokens": "string (e.g. 8.4K)",
      "type": "{request.type}",
      "price": number
    }}
    Limit the response to exactly 9 items.
    """

    # user_prompt = request.prompt
    user_prompt = f"Create a list of 9 high-end {request.type} generation prompts/models for a production marketplace."

    response = client.chat.completions.parse(
        # model="gpt-4o",
        model="gpt-4o-2024-08-06",
        messages=[
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_prompt},
        ],
        response_format=PromptList,
    )

    structured_data = response.choices[0].message.parsed
    # print(structured_data)
    return JSONResponse(
        content=[item.model_dump() for item in structured_data.items[:10]]
    )


if __name__ == "__main__":
    uvicorn.run(app, host="[IP_ADDRESS]", port=8000)
