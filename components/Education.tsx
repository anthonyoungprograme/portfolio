import { education, leadership } from "@/content/profile";
import Section from "./Section";

export default function Education() {
  return (
    <Section id="education" index="04" title="Education & leadership" kicker="Education & leadership">
      <div className="grid grid-cols-12 md:gap-x-10 gap-y-12">
        <div className="col-span-12 lg:col-span-7">
          <ol>
            {education.map((e, i) => (
              <li key={e.school} className={`py-6 ${i > 0 ? "border-t border-rule" : "pt-0"} reveal`}>
                <h3 className="font-serif text-2xl leading-tight">{e.school}</h3>
                <p className="mt-1 text-[15px]">{e.degree}</p>
                <p className="mt-1 font-mono text-xs text-muted">{e.detail}</p>
                {e.notes.length > 0 && <p className="mt-3 text-[14px] text-ink/75">{e.notes.join(" · ")}</p>}
              </li>
            ))}
          </ol>
        </div>
        <div className="col-span-12 lg:col-span-5">
          <p className="label mb-5">Teaching & mentorship</p>
          <ul className="space-y-6">
            {leadership.map((l) => (
              <li key={l.title} className="border-l-2 border-accent pl-5 reveal">
                <h3 className="font-serif text-xl leading-snug">{l.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-ink/80">{l.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
