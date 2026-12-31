import { profile } from "@/content/profile";

const nav = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  return (
    <header role="banner" className="sticky top-0 z-40 border-b border-rule bg-ivory/90 backdrop-blur-[2px]">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:bg-ink focus:px-3 focus:py-2 focus:text-ivory">
        Skip to content
      </a>
      <div className="wrap flex h-14 items-center justify-between">
        <a href="#top" className="font-serif text-lg tracking-tight">
          {profile.name}
        </a>
        <nav aria-label="Primary" className="flex items-center gap-5 md:gap-8">
          <ul className="hidden items-center gap-8 sm:flex">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="label link !text-ink">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={profile.links.resume}
            target="_blank"
            rel="noopener"
            className="font-mono text-[11px] uppercase tracking-[0.14em] border border-ink px-3 py-1.5 transition-colors hover:bg-ink hover:text-ivory"
          >
            Résumé ↗
          </a>
        </nav>
      </div>
    </header>
  );
}
