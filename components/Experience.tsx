import { experience } from "@/content/profile";
import Section from "./Section";

export default function Experience() {
  return (
    <Section id="experience" index="02" title="Experience" kicker="Experience">
      <ol>
        {experience.map((r, i) => (
          <li key={r.org} className={`grid grid-cols-12 md:gap-x-10 gap-y-3 py-9 ${i > 0 ? "border-t border-rule" : "pt-0"} reveal`}>
            <div className="col-span-12 md:col-span-3">
              <p className="font-mono text-xs text-ink">{r.dates}</p>
              <p className="mt-1 font-mono text-xs text-muted">{r.location}</p>
            </div>
            <div className="col-span-12 md:col-span-9">
              <h3 className="font-serif text-2xl leading-tight md:text-3xl">
                {r.org}
                <span className="text-muted"> — {r.title}</span>
              </h3>
              <p className="mt-2 text-[15px] italic text-muted">{r.summary}</p>
              <ul className="dash-list mt-5 max-w-[72ch] space-y-2.5 text-[14.5px] leading-relaxed text-ink/85">
                {r.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              {r.note && <p className="mt-4 font-mono text-[11px] text-muted">{r.note}</p>}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
