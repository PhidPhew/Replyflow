import Logo from "./Logo";

const links = [
  { href: "#questions", label: "What it answers" },
  { href: "#calculator", label: "Savings" },
  { href: "#handoff", label: "Safety" },
  { href: "#pricing", label: "Pricing" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-rose/70 bg-blush/90 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" aria-label="Replyflow home"><Logo /></a>
        <ul className="hidden items-center gap-7 text-[15px] text-ink md:flex">
          {links.map((l) => (
            <li key={l.href}><a className="hover:text-pine" href={l.href}>{l.label}</a></li>
          ))}
        </ul>
        <div className="flex items-center gap-4 text-[15px]">
          <a href="#" className="hidden text-ink hover:text-pine sm:inline">Log in</a>
          <a href="#pricing" className="rounded-full bg-pine px-4 py-2 font-semibold text-milk hover:bg-pine-soft">
            Install on Shopify
          </a>
        </div>
      </nav>
    </header>
  );
}
