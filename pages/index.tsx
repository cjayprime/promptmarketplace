import { useCallback } from "react";
import { useRouter } from "next/router";
import Image from "next/image";

import { Header } from "../components";

export default function Home() {
  const router = useRouter();

  const goToPricing = useCallback(() => {
    router.push("/pricing");
  }, [router]);

  const scrollTo = useCallback(() => {
    document
      .getElementById("read-more")
      ?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <>
      {/* <!-- TopAppBar --> */}
      <Header page="home" />

      <main className="relative pt-20">
        {/* <!-- Hero Section --> */}
        <section className="relative min-h-[795px] flex flex-col justify-center items-center px-6 overflow-hidden">
          {/* <!-- Background Decorative Elements --> */}
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary-container/10 blur-[120px] rounded-full -z-10"></div>
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-surface-tint/5 blur-[100px] rounded-full -z-10"></div>
          <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-7 flex flex-col items-start space-y-8">
              <div className="inline-flex items-center px-3 py-1 bg-secondary-container/30 border border-secondary-container text-secondary text-[10px] uppercase tracking-[0.2em] font-bold rounded-sm">
                v2.0 Neural Network Live
              </div>
              <h2 className="font-headline text-5xl md:text-8xl font-black tracking-tight leading-[0.9] text-on-surface">
                Unlock the Power of{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-br from-primary to-primary-fixed-dim neon-glow">
                  AI Prompts
                </span>
              </h2>
              <p className="text-on-surface-variant text-lg md:text-xl max-w-xl leading-relaxed font-light">
                The Cybernetic Gallery for high-precision linguistic
                engineering. Discover, deploy, and dominate with the
                industry&apos;s most advanced prompt primitives.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <button
                  className="px-10 py-4 bg-gradient-to-br from-primary to-primary-fixed-dim text-on-primary font-headline font-bold uppercase tracking-wider rounded-sm active:scale-95 transition-all shadow-[0_0_30px_rgba(0,242,255,0.2)] hover:shadow-[0_0_50px_rgba(0,242,255,0.4)] cursor-pointer"
                  onClick={goToPricing}
                >
                  Get Started
                </button>
                <button
                  className="px-10 py-4 border border-outline-variant text-primary-fixed font-headline font-bold uppercase tracking-wider rounded-sm hover:bg-surface-container-high transition-all active:scale-95 cursor-pointer"
                  onClick={scrollTo}
                >
                  Read More
                </button>
              </div>
            </div>
            {/* <!-- Hero Graphic (Asymmetrical) --> */}
            <div className="md:col-span-5 relative hidden md:block">
              <div className="relative z-10 p-4 border border-outline-variant/20 glass-panel rounded-lg transform rotate-3 shadow-2xl">
                <div className="flex items-center justify-between mb-4 pb-2 border-b border-outline-variant/20">
                  <span className="text-[10px] font-label text-zinc-500 uppercase tracking-widest">
                    System_Status: Optimal
                  </span>
                  <div className="flex gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-error-container"></div>
                    <div className="w-2 h-2 rounded-full bg-tertiary-container"></div>
                    <div className="w-2 h-2 rounded-full bg-primary-container"></div>
                  </div>
                </div>
                <div className="font-label text-xs text-primary/70 leading-relaxed space-y-2">
                  <p className="text-cyan-400">&gt;&gt; RUN INIT_SEQUENCE</p>
                  <p className="opacity-40">&gt;&gt; LOADING DATA_PLATES...</p>
                  <p className="opacity-60">
                    &gt;&gt; ENCRYPTING NEURAL_PATHS...
                  </p>
                  <div className="bg-surface-container-highest p-4 rounded mt-4 border-l-2 border-primary-container">
                    <p className="text-sm font-body text-on-surface italic">
                      &quot;Generate a high-fidelity architectural visualization
                      of a solarpunk metropolis during the blue hour, captured
                      with a 35mm lens...&quot;
                    </p>
                  </div>
                  <div className="flex justify-between items-center mt-4">
                    <span className="text-zinc-500">[2,482 TOKENS]</span>
                    <span className="text-primary-container">
                      STABILITY: 0.98
                    </span>
                  </div>
                </div>
              </div>
              {/* <!-- Decorative floating element --> */}
              <div className="absolute -bottom-8 -left-8 w-32 h-32 border border-primary/20 glass-panel rounded-lg -z-10 transform -rotate-12"></div>
            </div>
          </div>
        </section>
        {/* <!-- Bento Grid Section --> */}
        <section className="py-32 px-6 max-w-7xl mx-auto" id="read-more">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-xl">
              <span className="text-primary font-label uppercase tracking-[0.3em] text-xs font-bold block mb-4">
                Curated Engineering
              </span>
              <h3 className="font-headline text-4xl md:text-5xl font-extrabold tracking-tight">
                The Digital Exhibition
              </h3>
            </div>
            <div className="text-right">
              <span className="font-label text-zinc-500 text-xs uppercase tracking-widest">
                Global Marketplace Stats
              </span>
              <p className="font-headline text-3xl font-bold text-primary-container">
                4.8M+ PROMPTS
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-auto md:h-[700px]">
            {/* <!-- Large Feature Card --> */}
            <div className="md:col-span-2 md:row-span-2 bg-surface-container-low rounded-lg p-8 relative overflow-hidden group border border-outline-variant/5">
              <Image
                width={500}
                height={600}
                alt="Abstract visual"
                className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-30 transition-opacity"
                data-alt="abstract flowing liquid metal textures with cyan and deep navy blue light reflections and cinematic depth of field"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCip3bxq62hdDyLsOhRCcgX6LIZtgTg9ru0hsyADtX2HMZi3GhXzEtX-2i344_o8VLgRnOuU04A90HIh1xg4UvstK48vKGn3ViLdMDuvbkvMr2n5hfRZnxg9k4IZzAngGbfcCzIPsiOKo-zBNiy2df1SROpkHZVCmGejJo90Sr_T9834sw-aXI4IfACAaI3esdtZ8yRIeNaVbfxRHPRLF2qyqFYd4Ljhj9fswDrev8bs1kOKx34cBUUL4Dq2SNpBcepbLZXgl9H43Wl"
              />
              <div className="relative z-10 flex flex-col h-full justify-end">
                <span className="text-primary-container text-xs font-bold uppercase tracking-widest mb-2">
                  Master Series
                </span>
                <h4 className="text-3xl font-headline font-bold mb-4">
                  Hyper-Realistic Visual Primitives
                </h4>
                <p className="text-on-surface-variant max-w-sm mb-6">
                  Expertly crafted prompts for Midjourney and Stable Diffusion
                  that push the boundaries of neural art.
                </p>
                <a
                  className="flex items-center gap-2 text-primary-container font-label uppercase text-xs font-black tracking-widest hover:gap-4 transition-all"
                  href="#"
                >
                  Browse Collection{" "}
                  <span className="material-symbols-outlined text-sm">
                    arrow_forward
                  </span>
                </a>
              </div>
            </div>
            {/* <!-- Mid Card Top --> */}
            <div className="md:col-span-2 bg-surface-container-low rounded-lg p-8 border border-outline-variant/5 hover:border-primary-container/20 transition-all group">
              <div className="flex justify-between items-start">
                <div>
                  <span
                    className="material-symbols-outlined text-cyan-400 mb-4"
                    data-icon="auto_awesome"
                  >
                    auto_awesome
                  </span>
                  <h4 className="text-xl font-headline font-bold mb-2">
                    Code Synthesis
                  </h4>
                  <p className="text-on-surface-variant text-sm max-w-xs">
                    Complex logic structures for GPT-4 and Claude 3 Opus,
                    optimized for zero-shot accuracy.
                  </p>
                </div>
                <div className="bg-surface-container-highest p-3 rounded-lg border border-outline-variant/20">
                  <span
                    className="material-symbols-outlined text-zinc-500"
                    data-icon="code"
                  >
                    code
                  </span>
                </div>
              </div>
            </div>
            {/* <!-- Small Card 1 --> */}
            <div className="bg-surface-container-low rounded-lg p-6 border border-outline-variant/5 hover:bg-surface-container transition-colors">
              <span
                className="material-symbols-outlined text-cyan-400 mb-4"
                data-icon="token"
              >
                token
              </span>
              <h4 className="text-lg font-headline font-bold mb-2">
                Token Efficient
              </h4>
              <p className="text-on-surface-variant text-xs leading-relaxed">
                Compressed prompt structures to minimize latency and operational
                costs.
              </p>
            </div>
            {/* <!-- Small Card 2 --> */}
            <div className="bg-surface-container-low rounded-lg p-6 border border-outline-variant/5 hover:bg-surface-container transition-colors">
              <span
                className="material-symbols-outlined text-cyan-400 mb-4"
                data-icon="security"
              >
                security
              </span>
              <h4 className="text-lg font-headline font-bold mb-2">
                Prompt Shield
              </h4>
              <p className="text-on-surface-variant text-xs leading-relaxed">
                Verified templates resistant to injection and jailbreak
                attempts.
              </p>
            </div>
          </div>
        </section>
        {/* <!-- Prompt Terminal Section --> */}
        <section className="py-32 px-6 bg-surface-container-lowest overflow-hidden">
          <div className="max-w-5xl mx-auto">
            <div className="mb-16 text-center">
              <h3 className="font-headline text-4xl font-black mb-4">
                Precision Engineering
              </h3>
              <p className="text-zinc-500 font-label uppercase tracking-widest text-sm">
                Inspect the Raw Primitive Layer
              </p>
            </div>
            <div className="bg-surface-container-highest border border-primary-container/10 rounded-xl overflow-hidden shadow-2xl relative">
              {/* <!-- Glow effect --> */}
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary-container/10 blur-[80px] rounded-full"></div>
              <div className="flex items-center gap-4 px-6 py-4 bg-zinc-900 border-b border-white/5">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-zinc-700"></div>
                  <div className="w-3 h-3 rounded-full bg-zinc-700"></div>
                  <div className="w-3 h-3 rounded-full bg-zinc-700"></div>
                </div>
                <span className="text-xs font-label text-zinc-500 font-bold tracking-[0.2em]">
                  TERMINAL // PROMPT_ID: PX-992
                </span>
              </div>
              <div className="p-8 font-label text-sm md:text-base leading-relaxed text-on-surface-variant">
                <span className="text-primary-container">system:</span> You are
                a master cinematic director and world-builder.
                <br />
                <br />
                <span className="text-primary-container">user_input:</span>{" "}
                Construct a detailed{" "}
                <span className="text-primary font-bold">
                  narrative architect prompt
                </span>{" "}
                for a neo-noir detective thriller set in a floating cyberpunk
                enclave.
                <br />
                <br />
                <span className="text-zinc-500">
                  &gt;&gt; PROCESSING SYNTAX...
                </span>
                <br />
                <div className="mt-6 p-6 bg-background/50 border-l-4 border-primary-container font-body italic text-on-surface">
                  &quot;Atmosphere: Rain-slicked obsidian, volatile neon
                  reflections, claustrophobic urban geometry. Perspective:
                  Low-angle volumetric lighting, 8k resolution, Unreal Engine 5
                  render style. Narrative Hook: The protagonist, a synthetic
                  detective with a flickering ocular implant, stands at the edge
                  of Tier-1, looking down into the smog-filled abyss.&quot;
                </div>
              </div>
              <div className="px-8 py-4 bg-zinc-900/50 flex flex-wrap gap-4 items-center">
                <span className="px-3 py-1 bg-secondary-container/20 text-on-secondary-container text-[10px] font-bold uppercase tracking-wider rounded-sm border border-secondary-container/20">
                  Optimized
                </span>
                <span className="px-3 py-1 bg-secondary-container/20 text-on-secondary-container text-[10px] font-bold uppercase tracking-wider rounded-sm border border-secondary-container/20">
                  JSON-Output
                </span>
                <span className="px-3 py-1 bg-secondary-container/20 text-on-secondary-container text-[10px] font-bold uppercase tracking-wider rounded-sm border border-secondary-container/20">
                  Multi-Model
                </span>
              </div>
            </div>
          </div>
        </section>
        {/* <!-- CTA Section --> */}
        <section className="py-48 px-6 text-center relative overflow-hidden">
          <div className="max-w-3xl mx-auto relative z-10">
            <h3 className="font-headline text-5xl md:text-7xl font-black mb-8 leading-[0.9]">
              Ready to Enter{" "}
              <span className="text-cyan-400 italic">The Void?</span>
            </h3>
            <p className="text-on-surface-variant text-lg mb-12 max-w-xl mx-auto font-light leading-relaxed">
              Join 50,000+ engineers crafting the future of intelligence. Start
              your collection today with 10 free premium prompt tokens.
            </p>
            <button className="px-12 py-5 bg-gradient-to-br from-primary to-primary-fixed-dim text-on-primary font-headline font-black uppercase tracking-[0.2em] rounded-sm active:scale-95 transition-all shadow-[0_0_40px_rgba(0,242,255,0.3)]">
              Initiate Connection
            </button>
          </div>
          {/* <!-- Atmospheric gradients --> */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-primary-container/5 blur-[120px] rounded-t-full"></div>
          </div>
        </section>

        {/* <!-- Footer --> */}
        <footer className="py-20 px-6 border-t border-white/5 bg-surface-container-low">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <span
                  className="material-symbols-outlined text-cyan-400 text-2xl"
                  data-icon="terminal"
                >
                  terminal
                </span>
                <h2 className="text-xl font-black text-cyan-400 tracking-[-0.05em] font-headline uppercase">
                  PROMPT.VOID
                </h2>
              </div>
              <p className="text-zinc-500 text-sm max-w-xs font-light">
                The world&apos;s most advanced marketplace for curated prompt
                engineering primitives. Built for the synthetic era.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-16">
              <div className="space-y-4">
                <h5 className="font-headline font-bold text-xs uppercase tracking-[0.2em] text-on-surface">
                  Platform
                </h5>
                <ul className="space-y-2 text-zinc-500 text-xs uppercase tracking-widest font-medium">
                  <li>
                    <a
                      className="hover:text-primary transition-colors"
                      href="#"
                    >
                      Marketplace
                    </a>
                  </li>
                  <li>
                    <a
                      className="hover:text-primary transition-colors"
                      href="#"
                    >
                      Leaderboard
                    </a>
                  </li>
                  <li>
                    <a
                      className="hover:text-primary transition-colors"
                      href="#"
                    >
                      Collections
                    </a>
                  </li>
                </ul>
              </div>
              <div className="space-y-4">
                <h5 className="font-headline font-bold text-xs uppercase tracking-[0.2em] text-on-surface">
                  Resources
                </h5>
                <ul className="space-y-2 text-zinc-500 text-xs uppercase tracking-widest font-medium">
                  <li>
                    <a
                      className="hover:text-primary transition-colors"
                      href="#"
                    >
                      Documentation
                    </a>
                  </li>
                  <li>
                    <a
                      className="hover:text-primary transition-colors"
                      href="#"
                    >
                      API Keys
                    </a>
                  </li>
                  <li>
                    <a
                      className="hover:text-primary transition-colors"
                      href="#"
                    >
                      Changelog
                    </a>
                  </li>
                </ul>
              </div>
              <div className="space-y-4">
                <h5 className="font-headline font-bold text-xs uppercase tracking-[0.2em] text-on-surface">
                  Legal
                </h5>
                <ul className="space-y-2 text-zinc-500 text-xs uppercase tracking-widest font-medium">
                  <li>
                    <a
                      className="hover:text-primary transition-colors"
                      href="#"
                    >
                      Terms
                    </a>
                  </li>
                  <li>
                    <a
                      className="hover:text-primary transition-colors"
                      href="#"
                    >
                      Privacy
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-zinc-600 text-[10px] font-label uppercase tracking-widest">
              © 2024 PROMPT.VOID NEURAL SYSTEMS. ALL RIGHTS RESERVED.
            </p>
            <div className="flex gap-6">
              <span
                className="material-symbols-outlined text-zinc-600 hover:text-cyan-400 transition-colors cursor-pointer"
                data-icon="database"
              >
                database
              </span>
              <span
                className="material-symbols-outlined text-zinc-600 hover:text-cyan-400 transition-colors cursor-pointer"
                data-icon="monitoring"
              >
                monitoring
              </span>
              <span
                className="material-symbols-outlined text-zinc-600 hover:text-cyan-400 transition-colors cursor-pointer"
                data-icon="hub"
              >
                hub
              </span>
            </div>
          </div>
        </footer>
      </main>

      {/* <!-- BottomNavBar (Mobile Only) --> */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full h-20 flex justify-around items-center px-4 bg-[#131314]/90 backdrop-blur-xl border-t border-white/5 z-50 rounded-t-xl shadow-[0_-4px_24px_0_rgba(0,0,0,0.5)]">
        <button className="flex flex-col items-center justify-center text-cyan-400 bg-cyan-950/20 rounded-lg py-1 px-4 drop-shadow-[0_0_5px_rgba(0,242,255,0.4)] transition-all">
          <span
            className="material-symbols-outlined mb-1"
            data-icon="grid_view"
          >
            grid_view
          </span>
          <span className="font-['Inter'] text-[10px] uppercase tracking-widest font-medium">
            Gallery
          </span>
        </button>
        {/* <button className="flex flex-col items-center justify-center text-zinc-500 py-1 px-4 hover:bg-zinc-800/50 transition-all active:scale-90 duration-150">
          <span className="material-symbols-outlined mb-1" data-icon="layers">layers</span>
          <span className="font-['Inter'] text-[10px] uppercase tracking-widest font-medium">My Prompts</span>
        </button> */}
        <button className="flex flex-col items-center justify-center text-zinc-500 py-1 px-4 hover:bg-zinc-800/50 transition-all active:scale-90 duration-150">
          <span className="material-symbols-outlined mb-1" data-icon="token">
            token
          </span>
          <span className="font-['Inter'] text-[10px] uppercase tracking-widest font-medium">
            Pricing
          </span>
        </button>
      </nav>
    </>
  );
}
