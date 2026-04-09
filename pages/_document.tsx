import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en" className="dark">
      <Head>
        <meta content="width=device-width, initial-scale=1.0" name="viewport" />
        <title>PROMPT.VOID | Cybernetic Prompt Marketplace</title>
        {/* <script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script> */}
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700;800;900&amp;family=Inter:wght@300;400;500;600;700&amp;display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet" />
      </Head>

      <body className="bg-background text-on-background font-body selection:bg-primary-container selection:text-on-primary-container">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
