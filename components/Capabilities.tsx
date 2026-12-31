import { capabilities } from "@/content/profile";
import Section from "./Section";

export default function Capabilities() {
  return (
    <Section id="capabilities" index="03" title="Capabilities" kicker="What I’ve used in real work — and what I’m learning.">
      <div className="grid grid-cols-12 md:gap-x-10">
        <div className="col-span-12 md:col-span-3 mb-4 md:mb-0">
          <p className="label !text-ink">Demonstrated</p>
          <p className="mt-2 max-w-[24ch] text-[13px] leading-snug text-muted">Used in a role or project listed on this page.</p>
        </div>
        <div className="col-span-12 md:col-span-9">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">Demonstrated capabilities with evidence</caption>
            <thead className="sr-only">
              <tr>
                <th scope="col">Area</th>
                <th scope="col">Skills</th>
                <th scope="col">Where</th>
              </tr>
            </thead>
            <tbody>
              {capabilities.demonstrated.map((c) => (
                <tr key={c.area} className="border-t border-rule align-top reveal">
                  <th scope="row" className="w-[34%] py-4 pr-4 font-serif text-lg font-normal md:w-[26%]">
                    {c.area}
                  </th>
                  <td className="py-4 pr-4 text-[14.5px] leading-relaxed">
                    {c.items.join(" · ")}
                    <span className="mt-1 block font-mono text-[11px] text-muted md:hidden">{c.evidence}</span>
                  </td>
                  <td className="hidden py-4 text-right font-mono text-[11px] leading-relaxed text-muted md:table-cell md:w-[28%]">{c.evidence}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-12 grid grid-cols-12 md:gap-x-10 gap-y-10 border-t border-rule pt-8">
        <div className="col-span-12 md:col-span-3">
          <p className="label !text-ink">Also familiar</p>
        </div>
        <div className="col-span-12 md:col-span-3 -mt-6 md:mt-0">
          <p className="text-[14.5px] leading-relaxed">{capabilities.familiar.join(" · ")}</p>
        </div>
        <div className="col-span-12 md:col-span-2">
          <p className="label !text-ink">Learning now</p>
        </div>
        <ul className="col-span-12 md:col-span-4 -mt-6 md:mt-0 dash-list space-y-2 text-[14.5px] leading-relaxed">
          {capabilities.learning.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
