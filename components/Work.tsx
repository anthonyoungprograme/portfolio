import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/content/profile";
import Section from "./Section";
import PipelineDiagram from "./PipelineDiagram";

function List({ title, items, accent }: { title: string; items: string[]; accent?: boolean }) {
  return (
    <div>
      <h4 className={`label mb-3 ${accent ? "!text-accent" : ""}`}>{title}</h4>
      <ul className="dash-list space-y-2.5 text-[14.5px] leading-relaxed text-ink/85">
        {items.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </div>
  );
}

function ProjectEntry({ p }: { p: Project }) {
  return (
    <article id={p.id} aria-labelledby={`${p.id}-title`} className="grid grid-cols-12 md:gap-x-10 gap-y-8 border-t border-rule pt-10 first:border-t-0 first:pt-0">
      <div className="col-span-12 md:col-span-3 reveal">
        <p className="font-serif text-6xl leading-none text-rule md:text-7xl">{p.index}</p>
        <p className="mt-4 font-mono text-[11px] leading-relaxed text-muted">{p.context}</p>
        <p className="mt-3 inline-block border border-ink px-2 py-0.5 font-mono text-[10.5px] uppercase tracking-[0.1em]">{p.scope}</p>
      </div>

      <div className="col-span-12 md:col-span-9 reveal">
        <h3 id={`${p.id}-title`} className="font-serif text-3xl leading-tight tracking-[-0.01em] md:text-[2.6rem]">
          {p.title}
        </h3>
        <p className="mt-2 font-mono text-xs text-accent">{p.subtitle}</p>
        <p className="mt-6 max-w-[64ch] text-[16.5px] leading-relaxed">{p.summary}</p>

        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div>
            <h4 className="label mb-3">The problem</h4>
            <p className="text-[14.5px] leading-relaxed text-ink/85">{p.problem}</p>
          </div>
          <List title={p.scope === "Team project" ? "My contribution" : "What I built"} items={p.contributions} accent />
        </div>

        {p.pipeline && (
          <div className="mt-10">
            <PipelineDiagram steps={p.pipeline} caption="Census ACS + city utility costs → metro affordability index" />
          </div>
        )}

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {p.teamResults && <List title="Team results" items={p.teamResults} />}
          <List title={p.pipeline ? "Design notes & scope" : "Notes"} items={p.notes} />
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-rule pt-5">
          <span className="label">Stack</span>
          <ul className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-ink/80">
            {p.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          {p.links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noopener" className="link-static ml-auto inline-flex items-center gap-1 text-sm font-medium">
              {l.label} <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  return (
    <Section id="work" index="01" title="Selected work" kicker="Selected work — problem, data, result.">
      <div className="space-y-16">
        {projects.map((p) => (
          <ProjectEntry key={p.id} p={p} />
        ))}
      </div>
    </Section>
  );
}
