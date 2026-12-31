import type { PipelineStep } from "@/content/profile";

/**
 * Data-flow diagram built from real pipeline steps in content/profile.ts.
 * Horizontal on desktop, vertical on mobile. Plain HTML so it stays
 * readable, selectable, and accessible as an ordered list.
 */
export default function PipelineDiagram({ steps, caption }: { steps: PipelineStep[]; caption: string }) {
  return (
    <figure className="border border-rule bg-paper p-5 md:p-8">
      <figcaption className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
        <span className="label">Data flow</span>
        <span className="font-mono text-[11px] text-muted">{caption}</span>
      </figcaption>

      <ol className="relative grid grid-cols-1 gap-0 lg:grid-cols-6">
        {steps.map((s, i) => {
          const last = i === steps.length - 1;
          const isStore = s.tool.includes("Supabase");
          return (
            <li key={s.label} className="group relative flex lg:flex-col">
              {/* connector: vertical on mobile, horizontal on desktop */}
              <div className="relative mr-4 flex flex-col items-center lg:mr-0 lg:mb-4 lg:flex-row lg:items-center">
                <span
                  className={`relative z-10 flex h-7 w-7 shrink-0 items-center justify-center border font-mono text-[11px] transition-colors ${
                    isStore ? "border-accent bg-accent text-ivory" : "border-ink bg-ivory text-ink group-hover:bg-ink group-hover:text-ivory"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                {!last && (
                  <>
                    <span className="w-px flex-1 bg-ink/40 lg:hidden" aria-hidden="true" />
                    <span className="hidden h-px flex-1 bg-ink/40 lg:block" aria-hidden="true" />
                    <span className="hidden font-mono text-[10px] leading-none text-ink/50 lg:block" aria-hidden="true">▸</span>
                  </>
                )}
              </div>
              <div className={`pb-6 lg:pb-0 lg:pr-4 ${last ? "pb-0" : ""}`}>
                <p className="font-serif text-lg leading-tight">{s.label}</p>
                <p className={`mt-1 font-mono text-[10.5px] uppercase tracking-[0.08em] ${isStore ? "text-accent" : "text-muted"}`}>{s.tool}</p>
                <p className="mt-2 text-[13px] leading-snug text-ink/75">{s.detail}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </figure>
  );
}
