import React, { useCallback, useState } from "react";
import type {
  GetServerSidePropsContext,
  InferGetServerSidePropsType,
} from "next";
import Image from "next/image";
import { useRouter } from "next/router";
import { getAuth, buildClerkProps } from "@clerk/nextjs/server";
import { useAuth } from "@clerk/nextjs";

import { Header } from "../components";

export const getServerSideProps = async (ctx: GetServerSidePropsContext) => {
  const { sessionClaims } = getAuth(ctx.req);

  // If the user doesn't have any plan, redirect them
  if (!sessionClaims?.pla) {
    return {
      redirect: {
        destination: "/pricing",
        permanent: false,
      },
    };
  }

  return { props: { ...buildClerkProps(ctx.req), sessionClaims } };
};

type PromptType = {
  image: string;
  name: string;
  description: string;
  tokens: string;
  type: string;
  price: number;
  content: string;
};

export default function Gallery(
  props: InferGetServerSidePropsType<typeof getServerSideProps>,
) {
  const { sessionClaims } = props;

  const [tab, setTab] = useState("text");
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [selectedPrompt, setSelectedPrompt] = useState<PromptType | null>(null);
  const [prompts, setPrompts] = useState<PromptType[]>([
    // FOR DEBUGGING
    // {
    //   image:
    //     "https://lh3.googleusercontent.com/aida-public/AB6AXuCmFJTO0Jt0e9SJmbNDRO0MO90NGphpNXY98RdgoVGXFbCXNQ0kq_lGiZealYcZQuO6NOVDmYKDdjdmgdhMvy1IRc6uuohPUjtp0-dnoXq3jeBEzn3b5GWNonJP-GKSZKv0fhmjbro1pDXdqdF6sUnNDUxWobCW_10uB0I2-ibeMNLPK-XMfYrXFAVjfS4JsyAzJ-PTWcHFblVQfxXxWdHUbN7lLvd8HWoz3lXFoGD2SDtdvCf5hKTFKldzmcwjFRC4RGkl0_TyyeBJ",
    //   name: "NEON_VOID SYNTHESIZER",
    //   description:
    //     "Hyper-realistic cyberpunk architectural visualization engine.",
    //   tokens: "8.4K",
    //   type: "image",
    //   price: 45,
    // },
    // {
    //   image:
    //     "https://lh3.googleusercontent.com/aida-public/AB6AXuDrxoTnAAn3aXPySZZgXEbJipO4NanGSBjc7EYHtyGNCrF9rUcSLXRYF6O4fNbiO__OSRHPI4jsk-gOq91TqKlB6BkiZL4op4n1ahZcmb9lKVe1-2349moaPzYJC7UbocBvA4y29LYPqiow7YmhAiaO2hvsyrDOJSbzZj32PfQBqShahJ3cUlBijas9nFhg7detO6qtqyBk9eJG67QND0P1DBnGkIajS8Oi7xOtr16q_Jb3s3oxgPhd_Cy15bCGQTqTkOTawdORqUO6",
    //   name: "GHOST_WRITER V4",
    //   description:
    //     "Hyper-realistic cyberpunk architectural visualization engine.",
    //   tokens: "8.4K",
    //   type: "image",
    //   price: 45,
    // },
  ]);

  const { getToken } = useAuth();
  const router = useRouter();

  const goToPricing = useCallback(() => {
    router.push("/pricing");
  }, [router]);

  const onChangeTab = useCallback(
    (tab: string) => () => {
      setTab(tab);
    },
    [],
  );

  const onChangePrompt = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setPrompt(e.target.value);
    },
    [],
  );

  const onCopy = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      navigator.clipboard.writeText(selectedPrompt?.content || "");
      const target = e.currentTarget;
      const span = target.querySelector("span");
      if (span) {
        span.setAttribute("data-icon", "check");
        span.textContent = "check";
        target.classList.add("text-green-400", "border-green-400/30");
        setTimeout(() => {
          span.setAttribute("data-icon", "content_copy");
          span.textContent = "content_copy";
          target.classList.remove("text-green-400", "border-green-400/30");
        }, 2000);
      }
    },
    [selectedPrompt],
  );

  const onSubmit = useCallback(
    async (e: React.SubmitEvent<HTMLFormElement>) => {
      e.preventDefault();
      const token = await getToken();
      if (!token || !sessionClaims.pla) {
        return alert("Authentication required");
      }

      if (prompt?.length > 100) {
        return alert("Character limit: Your prompt must be at most 100 characters long");
      }

      setLoading(true);
      setSearched(true);
      fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ""}/api`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          type: tab,
          prompt,
        }),
      })
        .then((res) => res.text())
        .then((text) => {
          try {
            setLoading(false);

            const response = JSON.parse(text);
            if (response?.detail?.error) {
              return alert(response.detail.message);
            }
            setPrompts(response);
          } catch (err) {
            alert("Please try again, an error occurred");
            console.error(err);
          }
        })
        .catch((err: unknown) => {
          setLoading(false);
          console.error(err);
        });
    },
    [getToken, tab, prompt, sessionClaims],
  );

  const features = ((sessionClaims?.fea as string) || "")
    ?.split(",")
    ?.map((f: string) => f.replace(/u\:|_prompts/gim, ""));

  // console.dir("Prompts:", sessionClaims, features);

  return (
    <>
      <Header page="gallery" />

      <main className="min-h-screen pt-28 pb-32 px-6 max-w-7xl mx-auto">
        {/* Search & Filter Section */}
        <section className="mb-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
            <div className="max-w-2xl">
              <span className="label-md uppercase tracking-[0.2em] text-primary-fixed-dim font-label text-xs mb-4 block">
                Neural Repository
              </span>
              <h2 className="text-5xl md:text-7xl font-headline font-bold tracking-tighter leading-none text-white">
                THE CYBERNETIC GALLERY
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={
                  features?.includes("text") ? onChangeTab("text") : goToPricing
                }
                className={
                  tab === "text"
                    ? "cursor-pointer px-6 py-2 bg-secondary-container text-on-secondary-container rounded-sm text-xs font-label font-medium uppercase tracking-widest border border-primary/10 transition-all hover:bg-secondary-fixed-dim hover:text-on-secondary-fixed"
                    : "cursor-pointer px-6 py-2 bg-surface-container text-zinc-400 rounded-sm text-xs font-label font-medium uppercase tracking-widest border border-outline-variant/20 hover:border-primary/30 transition-all"
                }
              >
                Text {features?.includes("text") ? "" : "[UPGRADE]"}
              </button>

              <button
                onClick={
                  features?.includes("image")
                    ? onChangeTab("image")
                    : goToPricing
                }
                className={
                  tab === "image"
                    ? "cursor-pointer px-6 py-2 bg-secondary-container text-on-secondary-container rounded-sm text-xs font-label font-medium uppercase tracking-widest border border-primary/10 transition-all hover:bg-secondary-fixed-dim hover:text-on-secondary-fixed"
                    : "cursor-pointer px-6 py-2 bg-surface-container text-zinc-400 rounded-sm text-xs font-label font-medium uppercase tracking-widest border border-outline-variant/20 hover:border-primary/30 transition-all"
                }
              >
                Image {features?.includes("image") ? "" : "[UPGRADE]"}
              </button>

              <button
                onClick={
                  features?.includes("video")
                    ? onChangeTab("video")
                    : goToPricing
                }
                className={
                  tab === "video"
                    ? "cursor-pointer px-6 py-2 bg-secondary-container text-on-secondary-container rounded-sm text-xs font-label font-medium uppercase tracking-widest border border-primary/10 transition-all hover:bg-secondary-fixed-dim hover:text-on-secondary-fixed"
                    : "cursor-pointer px-6 py-2 bg-surface-container text-zinc-400 rounded-sm text-xs font-label font-medium uppercase tracking-widest border border-outline-variant/20 hover:border-primary/30 transition-all"
                }
              >
                Video {features?.includes("video") ? "" : "[UPGRADE]"}
              </button>
            </div>
          </div>

          <form className="relative group" onSubmit={onSubmit}>
            <input
              className="w-full bg-surface-container-low border-b-2 border-outline-variant py-6 px-4 text-xl font-headline tracking-widest focus:outline-none focus:border-primary-fixed transition-all placeholder:text-zinc-700 rounded-full"
              placeholder="GENERATE NEW PROMPTS"
              type="text"
              onChange={onChangePrompt}
            />
            <span
              className="absolute right-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-zinc-600 group-focus-within:text-cyan-400"
              data-icon="data_exploration"
            >
              data_exploration
            </span>
          </form>
        </section>

        {/* Gallery Grid */}
        <div
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8${loading ? " min-h-[500px]" : ""}`}
        >
          {/* Cards */}
          {loading ? (
            <div className="col-span-1 md:col-span-2 lg:col-span-3 flex flex-col items-center justify-center py-32">
              <div className="relative w-24 h-24 flex items-center justify-center">
                <div className="absolute inset-0 border-t-2 border-r-2 border-cyan-400 rounded-full animate-spin drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]"></div>
                <div className="absolute inset-2 border-b-2 border-l-2 border-violet-500 rounded-full animate-[spin_1.5s_linear_infinite_reverse] drop-shadow-[0_0_10px_rgba(139,92,246,0.8)]"></div>
                <div className="absolute inset-4 border-t-2 border-l-2 border-white/20 rounded-full animate-[spin_3s_linear_infinite]"></div>
                <span
                  className="material-symbols-outlined text-3xl text-cyan-400 animate-pulse drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]"
                  data-icon="data_exploration"
                >
                  data_exploration
                </span>
              </div>
              <p className="mt-8 text-sm font-label uppercase tracking-[0.3em] text-cyan-400 animate-pulse drop-shadow-[0_0_5px_rgba(34,211,238,0.5)]">
                Synthesizing...
              </p>
            </div>
          ) : prompts.length === 0 ? (
            <div className="col-span-1 md:col-span-2 lg:col-span-3 flex flex-col items-center justify-center py-32">
              <p className="mt-8 text-sm font-label uppercase tracking-[0.3em] text-cyan-400 animate-pulse drop-shadow-[0_0_5px_rgba(34,211,238,0.5)]">
                {searched ? "No prompts found" : "Search for prompts"}
              </p>
            </div>
          ) : (
            prompts.map((prompt, i) => (
              <div
                key={i}
                onClick={() => setSelectedPrompt(prompt)}
                className="glass-card group relative overflow-hidden rounded-lg border border-white/5 neon-glow-hover transition-all duration-300 cursor-pointer"
              >
                <div className="h-64 overflow-hidden relative">
                  {/* <Image className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" data-alt="Abstract 3D render of flowing liquid metal with cyan and violet reflections on dark background" src={prompt.image} /> */}

                  <Image
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    alt={prompt.name || "Gallery image"}
                    src={prompt.image}
                    width="100"
                    height="100"
                  />

                  <div className="absolute top-4 right-4 px-3 py-1 bg-background/80 backdrop-blur-md rounded-sm border border-primary/20">
                    <span className="text-[10px] font-label font-bold text-primary-fixed-dim uppercase tracking-tighter">
                      {prompt.tokens} TOKENS
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-headline font-bold text-xl text-white tracking-tight group-hover:text-cyan-400 transition-colors">
                        {prompt.name?.toUpperCase?.()}
                      </h3>
                      <p className="text-zinc-500 text-sm mt-1 font-body">
                        {prompt.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-8 border-t border-white/5 pt-4">
                    <div className="flex items-center gap-2">
                      <span
                        className="material-symbols-outlined text-zinc-500 text-sm"
                        data-icon="category"
                      >
                        {prompt.type === "image" && "category"}
                        {prompt.type === "text" && "description"}
                        {prompt.type === "video" && "videocam"}
                      </span>
                      <span className="text-[10px] font-label text-zinc-400 uppercase tracking-widest">
                        {prompt.type?.toUpperCase?.()}
                      </span>
                    </div>
                    <span className="text-lg font-headline font-bold text-primary-container tracking-tighter">
                      {prompt.price} CRP
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Section Spacer */}
        <div className="h-32"></div>

        {/* Bottom Call to Action */}
        <section className="relative bg-surface-container-low rounded-xl p-12 border border-white/5 overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
            <div className="w-full h-full bg-gradient-to-l from-primary-container/40 to-transparent"></div>
          </div>
          <div className="relative z-10 max-w-xl">
            <h2 className="text-4xl font-headline font-bold text-white mb-4 tracking-tight">
              CONTRIBUTE TO THE VOID
            </h2>
            <p className="text-zinc-400 mb-8 font-body text-lg">
              Your technical expertise is valuable. Upload your curated prompt
              libraries and earn credits on every execution.
            </p>
            <button className="px-8 py-4 bg-gradient-to-br from-primary to-primary-fixed-dim text-on-primary font-headline font-bold tracking-widest uppercase text-sm rounded-sm shadow-[0_0_20px_rgba(0,242,255,0.2)] hover:scale-105 active:scale-95 transition-all">
              Launch Creator Terminal
            </button>
          </div>
        </section>
      </main>

      {/* Modal */}
      {selectedPrompt && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <div
            className="absolute inset-0 bg-[#000]/60 backdrop-blur-md"
            onClick={() => setSelectedPrompt(null)}
          ></div>
          <div className="relative w-full max-w-3xl glass-card border border-primary/30 rounded-xl overflow-hidden shadow-[0_0_50px_rgba(34,211,238,0.15)] flex flex-col max-h-[90vh]">
            {/* Header */}
            <div className="p-6 border-b border-white/10 flex justify-between items-center bg-white/5 shrink-0">
              <div className="flex items-center gap-3">
                <span
                  className="material-symbols-outlined text-cyan-400"
                  data-icon="terminal"
                >
                  terminal
                </span>
                <h3 className="font-headline font-bold text-xl text-white tracking-widest">
                  {selectedPrompt.name?.toUpperCase?.()}
                </h3>
              </div>
              <button
                onClick={() => setSelectedPrompt(null)}
                className="text-zinc-500 hover:text-white transition-colors"
              >
                <span className="material-symbols-outlined" data-icon="close">
                  close
                </span>
              </button>
            </div>

            {/* Content */}
            <div className="p-6 sm:p-8 overflow-y-auto custom-scrollbar bg-surface-container/50">
              <div className="mb-6">
                <span className="text-[10px] font-label text-cyan-400 uppercase tracking-[0.2em] mb-2 block">
                  System Definition
                </span>
                <p className="text-zinc-400 font-body text-sm leading-relaxed">
                  {selectedPrompt.description}
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between mb-3 border-b border-white/5 pb-2">
                  <span className="text-[10px] font-label text-violet-400 uppercase tracking-[0.2em]">
                    Prompt Syntax
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-label bg-white/5 px-2 py-1 rounded text-zinc-400 tracking-widest">
                      {selectedPrompt.tokens} TOKENS
                    </span>
                  </div>
                </div>
                <div className="bg-[#0A0A0B] border border-white/5 rounded-lg p-5 relative group">
                  <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-primary/5 to-transparent pointer-events-none rounded-lg"></div>
                  <pre className="font-mono text-sm text-zinc-300 whitespace-pre-wrap leading-relaxed relative z-10 selection:bg-cyan-500/30">
                    {selectedPrompt.content ||
                      "No detailed content available for this prompt model. The system requires an elevated clearance to synthesize."}
                  </pre>

                  <button
                    className="absolute top-3 right-3 text-zinc-500 hover:text-cyan-400 transition-colors z-20 opacity-0 group-hover:opacity-100 bg-[#0A0A0B] p-1.5 rounded-md border border-white/10"
                    onClick={onCopy}
                  >
                    <span
                      className="material-symbols-outlined text-[18px]"
                      data-icon="content_copy"
                    >
                      content_copy
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-white/10 bg-white/5 flex justify-between items-center shrink-0">
              <div className="flex items-center gap-2 text-zinc-400">
                <span
                  className="material-symbols-outlined text-[16px]"
                  data-icon="lock_open"
                >
                  lock_open
                </span>
                <span className="text-[10px] uppercase tracking-widest font-label">
                  Ready for deployment
                </span>
              </div>
              <button
                onClick={() => setSelectedPrompt(null)}
                className="px-6 py-2 bg-gradient-to-r from-primary/20 to-primary-container text-cyan-50 border border-primary/30 font-label font-bold text-xs uppercase tracking-widest rounded transition-all hover:bg-primary/30 hover:shadow-[0_0_15px_rgba(34,211,238,0.4)]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* BottomNavBar (Mobile only) */}
      <nav className="md:hidden bg-[#131314]/90 backdrop-blur-xl fixed bottom-0 left-0 w-full h-20 flex justify-around items-center px-4 z-50 rounded-t-xl border-t border-white/5 shadow-[0_-4px_24px_0_rgba(0,0,0,0.5)]">
        <button className="flex flex-col items-center justify-center text-cyan-400 bg-cyan-950/20 rounded-lg py-1 px-4 drop-shadow-[0_0_5px_rgba(0,242,255,0.4)] transition-all">
          <span className="material-symbols-outlined" data-icon="grid_view">
            grid_view
          </span>
          <span className="font-['Inter'] text-[10px] uppercase tracking-widest font-medium mt-1">
            Explore
          </span>
        </button>
        {/* <button className="flex flex-col items-center justify-center text-zinc-500 py-1 px-4 hover:bg-zinc-800/50 transition-all">
          <span className="material-symbols-outlined" data-icon="layers">layers</span>
          <span className="font-['Inter'] text-[10px] uppercase tracking-widest font-medium mt-1">My Prompts</span>
        </button> */}
        <button className="flex flex-col items-center justify-center text-zinc-500 py-1 px-4 hover:bg-zinc-800/50 transition-all">
          <span className="material-symbols-outlined" data-icon="token">
            token
          </span>
          <span className="font-['Inter'] text-[10px] uppercase tracking-widest font-medium mt-1">
            Pricing
          </span>
        </button>
      </nav>
    </>
  );
}
