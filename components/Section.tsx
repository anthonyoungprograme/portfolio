type Props = {
  id: string;
  index: string;
  title: string;
  kicker?: string;
  children: React.ReactNode;
};

/** Editorial section: hairline on top, numbered label column on the left. */
export default function Section({ id, index, title, kicker, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="wrap mt-24 md:mt-32">
      <div className="grid grid-cols-12 md:gap-x-10 border-t border-ink pt-6">
        <div className="col-span-12 md:col-span-3 reveal">
          <p className="label">
            <span className="text-accent">{index}</span> — {title}
          </p>
        </div>
        <div className="col-span-12 md:col-span-9 mt-4 md:mt-0 reveal">
          <h2 id={`${id}-title`} className="font-serif text-4xl leading-[1.05] tracking-[-0.015em] md:text-5xl">
            {kicker ?? title}
          </h2>
        </div>
      </div>
      <div className="mt-10 md:mt-14">{children}</div>
    </section>
  );
}
