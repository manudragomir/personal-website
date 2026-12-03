import Link from "next/link";

const navItems = [
  { label: "Home", href: "/" },
  { label: "AI Olympiad Lab", href: "/ai-olympiad-lab" },
  { label: "AI Olympiad International", href: "/en/ai-olympiad-lab" },
  { label: "Books", href: "/books" }
];

export default function Navbar() {
  return (
    <header
      id="site-header"
      className="sticky top-0 z-20 border-b border-white/10 bg-background/95 backdrop-blur"
    >
      <nav className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-4">
        <ul className="flex flex-wrap items-center gap-5 text-sm text-muted">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link className="transition hover:text-foreground" href={item.href}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
