import Link from "next/link";

const navItems = [
  { label: "Home", shortLabel: "Home", href: "/" },
  { label: "AI Olympiad Lab", shortLabel: "AI Lab", href: "/ai-olympiad-lab" },
  { label: "AI Olympiad International", shortLabel: "AI Lab EN", href: "/en/ai-olympiad-lab" },
  { label: "Books", shortLabel: "Books", href: "/books" }
];

export default function Navbar() {
  return (
    <header
      id="site-header"
      className="sticky top-0 z-20 border-b border-white/10 bg-background/95 backdrop-blur"
    >
      <nav className="mx-auto flex w-full max-w-5xl items-center px-4 py-3 sm:px-6 sm:py-4">
        <ul className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-muted sm:gap-x-5 sm:text-sm">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link className="transition hover:text-foreground" href={item.href}>
                <span className="sm:hidden">{item.shortLabel}</span>
                <span className="hidden sm:inline">{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
