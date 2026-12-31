import { ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";

export default function Contact() {
  const links = [
    { href: profile.links.linkedin, label: "LinkedIn" },
    { href: profile.links.resume, label: "Résumé (PDF)" },
    ...(profile.links.github ? [{ href: profile.links.github, label: "GitHub" }] : []),
  ];
  return (
    <section id="contact" aria-labelledby="contact-title" className="mt-24 bg-ink text-ivory md:mt-32">
      <div className="wrap grid grid-cols-12 md:gap-x-10 gap-y-8 py-16 md:py-24">
        <div className="col-span-12 md:col-span-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/60">
            <span className="text-[#8FB4E3]">06</span> — Contact
          </p>
        </div>
        <div className="col-span-12 md:col-span-9">
          <h2 id="contact-title" className="font-serif text-5xl leading-[1] tracking-[-0.02em] md:text-7xl">
            Let’s talk about <span className="italic">data.</span>
          </h2>
          <p className="mt-6 max-w-[52ch] text-[15.5px] leading-relaxed text-ivory/75">
            I’m looking for Summer 2027 internships in data science &amp; AI, data engineering, and business &amp; financial analytics — in New York and across the U.S.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-10 inline-block font-serif text-3xl underline decoration-ivory/30 decoration-1 underline-offset-[10px] transition-colors hover:text-[#8FB4E3] hover:decoration-[#8FB4E3] md:text-4xl"
          >
            {profile.email}
          </a>
          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-ivory/15 pt-6">
            {links.map((l) => (
              <li key={l.label}>
                <a href={l.href} target="_blank" rel="noopener" className="link inline-flex items-center gap-1 text-[15px] hover:!text-[#8FB4E3]">
                  {l.label} <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <footer className="border-t border-ivory/15">
        <div className="wrap flex flex-wrap justify-between gap-2 py-6 font-mono text-[11px] text-ivory/50">
          <span>© 2026 {profile.name}</span>
          <span>Designed and built in New York · Next.js, TypeScript, Tailwind</span>
        </div>
      </footer>
    </section>
  );
}
