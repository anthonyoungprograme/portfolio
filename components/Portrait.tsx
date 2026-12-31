import { profile } from "@/content/profile";

/**
 * Portrait slot. To use a real photo: put it in /public (e.g. portrait.jpg)
 * and set `photo: "/portrait.jpg"` in content/profile.ts. 4:5 crop works best.
 */
export default function Portrait() {
  return (
    <figure className="relative w-full">
      <div className="relative aspect-[4/5] w-full overflow-hidden border border-rule bg-paper">
        {profile.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={profile.photo}
            alt={`Portrait of ${profile.name}`}
            className="h-full w-full object-cover object-top"
            width={800}
            height={1000}
          />
        ) : (
          <div className="flex h-full w-full flex-col justify-between p-6" aria-hidden="true">
            <span className="label">Portrait</span>
            <span className="font-serif text-[6rem] sm:text-[7.5rem] leading-none tracking-tight text-ink/90 lg:text-[9rem]">
              Z<span className="italic text-accent">Z</span>
            </span>
            <span className="label">New York · 2026</span>
          </div>
        )}
      </div>
      <figcaption className="mt-3 hidden justify-between label sm:flex">
        <span>{profile.location}</span>
        <span>Columbia University</span>
      </figcaption>
    </figure>
  );
}
