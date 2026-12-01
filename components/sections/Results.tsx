"use client";

import Image from "next/image";
import { useState } from "react";
import { MoveHorizontal } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { results, type ResultPair } from "@/lib/site";

function CompareCard({ item }: { item: ResultPair }) {
  const [position, setPosition] = useState(50);

  return (
    <figure
      data-reveal
      className="reveal group border border-white/10 bg-panel p-2.5 transition-colors duration-300 hover:border-lime/40"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-ink select-none">
        <Image
          src={item.after}
          alt={`Demo after visual for ${item.label} — illustrative, not a real GOOD SHAPE member result.`}
          fill
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw"
          className="object-cover"
        />

        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src={item.before}
            alt={`Demo before visual for ${item.label} — illustrative, not a real GOOD SHAPE member result.`}
            fill
            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-ink/10" />
        </div>

        <span
          className={`absolute top-3 left-3 border border-white/20 bg-ink/75 px-2.5 py-1 text-[0.5rem] font-semibold tracking-[0.14em] text-chalk/80 uppercase backdrop-blur-sm transition-opacity duration-200 ${
            position < 16 ? "opacity-0" : "opacity-100"
          }`}
        >
          Before
        </span>
        <span
          className={`absolute top-3 right-3 border border-lime/40 bg-ink/75 px-2.5 py-1 text-[0.5rem] font-semibold tracking-[0.14em] text-lime uppercase backdrop-blur-sm transition-opacity duration-200 ${
            position > 84 ? "opacity-0" : "opacity-100"
          }`}
        >
          After
        </span>

        <div
          className="pointer-events-none absolute inset-y-0 z-10 w-px bg-lime/90"
          style={{ left: `${position}%` }}
          aria-hidden="true"
        >
          <span className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-lime bg-ink text-lime shadow-lg">
            <MoveHorizontal size={14} aria-hidden="true" />
          </span>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          aria-label={`Compare demo before and after visuals for ${item.label}`}
          className="absolute inset-0 z-20 h-full w-full cursor-ew-resize appearance-none bg-transparent opacity-0 [touch-action:pan-y]"
        />

        <span className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 border border-white/15 bg-ink/70 px-2.5 py-1 text-[0.48rem] font-semibold tracking-[0.16em] text-chalk/70 uppercase backdrop-blur-sm">
          Drag to compare
        </span>
      </div>

      <figcaption className="flex items-center justify-between px-2 py-3">
        <div>
          <p className="text-[0.6rem] font-semibold tracking-[0.15em] text-chalk/75 uppercase">
            {item.label}
          </p>
          <p className="mt-1 text-[0.58rem] text-ash/80">{item.focus}</p>
        </div>
        <span className="border border-white/15 px-2 py-1 text-[0.48rem] font-semibold tracking-[0.14em] text-lime uppercase">
          Demo
        </span>
      </figcaption>
    </figure>
  );
}

export function Results() {
  return (
    <section id="results" className="relative overflow-hidden bg-ink">
      <div
        className="pointer-events-none absolute top-0 left-1/2 h-[24rem] w-[46rem] -translate-x-1/2 rounded-full bg-lime/6 blur-[140px]"
        aria-hidden="true"
      />
      <div className="container-gm section-space relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div data-reveal className="reveal lg:col-span-7">
            <SectionHeading
              eyebrow="Results"
              title={
                <>
                  Before &amp;
                  <br />
                  <span className="text-lime">After.</span>
                </>
              }
              intro="Drag the slider on each card to compare. Real change comes from consistent sessions, guided training and time on the floor."
            />
          </div>
          <div
            data-reveal
            className="reveal lg:col-span-5 lg:pb-2 lg:text-right"
            style={{ "--reveal-delay": "80ms" } as React.CSSProperties}
          >
            <p className="ml-auto max-w-sm text-[0.68rem] leading-relaxed text-ash/85">
              The before/after visuals below are illustrative demo placeholders.
              They do not represent real GOOD SHAPE members, and no specific
              result is claimed or guaranteed.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((item, index) => (
            <div
              key={item.id}
              style={
                { "--reveal-delay": `${index * 80}ms` } as React.CSSProperties
              }
            >
              <CompareCard item={item} />
            </div>
          ))}
        </div>

        <p className="mt-8 text-[0.62rem] leading-relaxed text-ash/85">
          Demo visuals only. Add real before/after photographs with member
          consent before presenting them as genuine results.
        </p>
      </div>
    </section>
  );
}
