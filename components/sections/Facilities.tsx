import Image from "next/image";
import {
  Activity,
  ArrowUpRight,
  Check,
  Dumbbell,
  HeartPulse,
  Monitor,
  Music,
  UserRound,
  Users,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { amenities, programs, whyChoose } from "@/lib/site";

const icons = [
  Dumbbell,
  HeartPulse,
  Music,
  Activity,
  Users,
  UserRound,
  Monitor,
];

export function Facilities() {
  return (
    <section id="facilities" className="relative bg-coal">
      <div className="container-gm section-space">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div data-reveal className="reveal">
            <SectionHeading
              eyebrow="What's inside"
              title={
                <>
                  Programs &amp; <span className="text-lime">Facilities.</span>
                </>
              }
              intro="Seven ways to train, plus the amenities that make every session comfortable."
            />
          </div>
          <div
            data-reveal
            className="reveal hidden items-center gap-3 text-[0.6rem] font-semibold tracking-[0.16em] text-ash uppercase lg:flex"
            style={{ "--reveal-delay": "80ms" } as React.CSSProperties}
          >
            <span className="h-px w-12 bg-lime/60" />
            Seven programs · One studio
          </div>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map((program, index) => {
            const Icon = icons[index] ?? Dumbbell;
            return (
              <article
                key={program.title}
                data-reveal
                className="reveal group relative overflow-hidden border border-white/10 bg-panel transition-colors duration-300 hover:border-lime/50"
                style={
                  { "--reveal-delay": `${(index % 3) * 70}ms` } as React.CSSProperties
                }
              >
                <div className="image-shine relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={program.image}
                    alt={`${program.title} at GOOD SHAPE.`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-ink/5 opacity-90 transition-opacity duration-300 group-hover:opacity-100" />

                  <span className="absolute top-4 left-4 flex h-9 w-9 items-center justify-center border border-white/20 bg-ink/55 text-lime backdrop-blur-sm">
                    <Icon size={16} aria-hidden="true" />
                  </span>
                  <span className="absolute top-4 right-4 text-[0.55rem] font-semibold tracking-[0.16em] text-chalk/80 uppercase">
                    0{index + 1}
                  </span>
                </div>

                <div className="relative -mt-14 p-5 sm:p-6">
                  <p className="text-[0.55rem] font-semibold tracking-[0.2em] text-lime uppercase">
                    {program.tag}
                  </p>
                  <div className="mt-2 flex items-end justify-between gap-4">
                    <h3 className="font-display text-[1.4rem] leading-tight tracking-wide text-chalk sm:text-[1.55rem]">
                      {program.title}
                    </h3>
                    <span className="mb-1 flex h-9 w-9 shrink-0 items-center justify-center border border-white/15 text-ash transition-all duration-300 group-hover:border-lime group-hover:bg-lime group-hover:text-ink">
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </span>
                  </div>
                  <p className="mt-2 max-w-[32ch] text-[0.77rem] leading-[1.7] text-ash">
                    {program.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-14 border-t border-white/10 pt-10">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div data-reveal className="reveal lg:col-span-6">
              <p className="eyebrow">Facilities &amp; amenities</p>
              <h3 className="mt-4 font-display text-[1.8rem] leading-none tracking-wide text-chalk sm:text-[2.1rem]">
                Everything You Need.
              </h3>
            </div>
            <p
              data-reveal
              className="reveal max-w-xl text-[0.8rem] leading-relaxed text-ash lg:col-span-6 lg:ml-auto lg:text-right"
              style={{ "--reveal-delay": "70ms" } as React.CSSProperties}
            >
              A clean, comfortable and safety-conscious studio with the
              facilities that support a consistent routine.
            </p>
          </div>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {amenities.map((amenity, index) => (
              <li
                key={amenity}
                data-reveal
                className="reveal flex items-start gap-3 border border-white/10 bg-panel px-4 py-3.5 text-[0.8rem] leading-snug text-chalk/80"
                style={
                  { "--reveal-delay": `${(index % 3) * 50}ms` } as React.CSSProperties
                }
              >
                <Check
                  size={14}
                  strokeWidth={3}
                  className="mt-0.5 shrink-0 text-lime"
                  aria-hidden="true"
                />
                {amenity}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 grid gap-8 border-t border-white/10 pt-10 lg:grid-cols-12">
          <div data-reveal className="reveal lg:col-span-4">
            <p className="eyebrow">Why choose us</p>
            <h3 className="mt-4 font-display text-[1.8rem] leading-tight tracking-wide text-chalk sm:text-[2.1rem]">
              Why Choose
              <br />
              <span className="text-lime">GOOD SHAPE?</span>
            </h3>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-8">
            {whyChoose.map((reason, index) => (
              <li
                key={reason}
                data-reveal
                className="reveal flex items-start gap-3 border border-white/10 bg-panel/60 px-4 py-3.5"
                style={
                  { "--reveal-delay": `${(index % 2) * 60}ms` } as React.CSSProperties
                }
              >
                <span className="mt-0.5 text-[0.58rem] font-semibold tracking-[0.12em] text-lime">
                  0{index + 1}
                </span>
                <span className="text-[0.8rem] leading-snug text-chalk/80">
                  {reason}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-8 text-[0.62rem] leading-relaxed text-ash/85">
          Photographs show the GOOD SHAPE studio. Facility and program
          availability can be confirmed directly with GOOD SHAPE.
        </p>
      </div>
    </section>
  );
}
