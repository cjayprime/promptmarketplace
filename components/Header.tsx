import Nav from "./Nav";

type HeaderProps = {
  page: "home" | "gallery" | "pricing";
};

export default function Header(props: HeaderProps) {
  const { page } = props;
  return (
    <header className="fixed top-0 z-50 w-full h-20 flex justify-between items-center px-6 bg-[#131314]/80 backdrop-blur-md shadow-[0_8px_32px_0_rgba(0,242,255,0.05)] bg-zinc-900/40">
      <div className="flex items-center gap-3">
        <span
          className="material-symbols-outlined text-cyan-400 text-2xl"
          data-icon="terminal"
        >
          terminal
        </span>
        <h1 className="text-2xl font-black text-cyan-400 tracking-[-0.05em] font-['Space_Grotesk'] uppercase text-sm font-bold">
          PROMPT.VOID
        </h1>
      </div>

      <nav className="hidden md:flex items-center space-gap-8">
        <a
          className={`${page === "home" ? "text-cyan-400" : "text-zinc-500"} drop-shadow-[0_0_10px_#00f2ff] font-label uppercase tracking-widest text-xs font-medium px-4`}
          href="/"
        >
          Home
        </a>

        <a
          className={`${page === "gallery" ? "text-cyan-400" : "text-zinc-500"} drop-shadow-[0_0_10px_#00f2ff] font-label uppercase tracking-widest text-xs font-medium px-4`}
          href="/gallery"
        >
          Gallery
        </a>

        <a
          className={`${page === "pricing" ? "text-cyan-400" : "text-zinc-500"} drop-shadow-[0_0_10px_#00f2ff] font-label uppercase tracking-widest text-xs font-medium px-4`}
          href="/pricing"
        >
          Pricing
        </a>
      </nav>

      <Nav />
    </header>
  );
}
