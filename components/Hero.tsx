import { ArrowUpRight, Mail } from "lucide-react";
import { profile, stats } from "@/content/profile";
import Portrait from "./Portrait";

export default function Hero() {
  const actions = [
    { href: profile.links.resume, label: "Résumé (PDF)", external: true },
    { href: profile.links.linkedin, label: "LinkedIn", external: true },
    ...(profile.links.github ? [{ href: profile.links.github, label: "GitHub", external: true }] : []),
  ];

  return (
    <section id="top" aria-labelledby="hero-name" className="wrap pt-10 md:pt-16">
      <div className="grid grid-cols-12 gap-y-10 md:gap-x-10">
        <div className="col-span-12 max-w-[250px] sm:col-span-6 sm:max-w-none md:col-span-4 reveal">
          <Portrait />
        </div>

        <div className="col-span-12 md:col-span-8 flex flex-col reveal">
          <p className="label mb-6">Portfolio — {profile.role}</p>
          <h1 id="hero-name" className="font-serif text-[3.4rem] leading-[0.95] tracking-[-0.02em] sm:text-7xl lg:text-[6.5rem]">
            {profile.name}
          </h1>
          <p className="mt-4 font-mono text-xs text-muted">{profile.affiliation}</p>

          <p className="mt-10 max-w-[34ch] font-serif text-2xl italic leading-snug text-ink md:text-[2rem] md:leading-[1.2]">
            {profile.headline}
          </p>
          <ul aria-label="Core tools" className="mt-5 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[12px] text-muted">
            {profile.keywords.map((k, i) => (
              <li key={k} className="flex items-center gap-3">
                {i > 0 && <span aria-hidden="true" className="text-rule">·</span>}
                <span className="text-ink/80">{k}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-[62ch] text-[15.5px] leading-relaxed text-ink/80">{profile.intro}</p>

          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 text-[15px]">
            {actions.map((a) => (
              <a key={a.label} href={a.href} target="_blank" rel="noopener" className="link-static inline-flex items-center gap-1 font-medium">
                {a.label}
                <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
              </a>
            ))}
            <a href={`mailto:${profile.email}`} className="link-static inline-flex items-center gap-1.5 font-medium">
              <Mail size={15} strokeWidth={1.6} aria-hidden="true" />
              {profile.email}
            </a>
          </div>

          <p className="mt-8 flex max-w-[62ch] items-start gap-2.5 text-sm text-muted">
            <span className="mt-[7px] inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
            {profile.seeking}
          </p>
        </div>
      </div>

      <dl className="mt-16 grid grid-cols-2 border-t border-ink md:mt-20 md:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`py-6 pr-4 ${i % 2 === 1 ? "pl-4 md:pl-6 border-l border-rule" : ""} ${i === 2 ? "md:pl-6 md:border-l md:border-rule" : ""} ${i >= 2 ? "border-t border-rule md:border-t-0" : ""} reveal`}
          >
            <dt className="sr-only">{s.label}</dt>
            <dd>
              <span className="block font-serif text-4xl tracking-tight md:text-5xl">{s.value}</span>
              <span className="mt-2 block max-w-[26ch] text-[13px] leading-snug text-muted">{s.label}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
