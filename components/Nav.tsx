import { Show, SignInButton, UserButton } from "@clerk/nextjs";

export default function Nav() {
    return (
        <nav className="text-on-surface w-[150px]">
            <Show when="signed-out">
                <SignInButton mode="modal">
                    <button className="cursor-pointer text-zinc-500 hover:text-cyan-200 font-label uppercase tracking-widest text-xs font-bold transition-all">
                        Login
                    </button>
                </SignInButton>
            </Show>
            <Show when="signed-in">
                <UserButton showName />
            </Show>
        </nav>
    );
}