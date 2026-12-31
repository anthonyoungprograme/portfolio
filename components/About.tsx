import { about } from "@/content/profile";
import Section from "./Section";

export default function About() {
  const [first, ...rest] = about;
  return (
    <Section id="about" index="05" title="About" kicker="About">
      <div className="grid grid-cols-12 md:gap-x-10 gap-y-8">
        <p className="col-span-12 md:col-span-7 font-serif text-2xl leading-[1.35] md:text-[1.85rem] reveal">{first}</p>
        <div className="col-span-12 md:col-span-5 space-y-5 text-[15px] leading-relaxed text-ink/85 reveal">
          {rest.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </Section>
  );
}
