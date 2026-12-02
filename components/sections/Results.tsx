"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { transformations, type Transformation } from "@/lib/site";

function BeforeAfterCard({ item }: { item: Transformation }) {
  // 0 = complete Before visible, 100 = complete After visible.
  const [position, setPosition] = useState(0);

  return (
    <figure className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-panel shadow-[0_28px_70px_-46px_rgba(0,0,0,0.95)] transition-[border-color,box-shadow,transform] duration-500 hover:-translate-y-0.5 hover:border-lime/35 hover:shadow-[0_42px_90px_-46px_rgba(200,255,0,0.22)]">
      <div className="relative aspect-[3/4] overflow-hidden bg-ink select-none focus-within:ring-1 focus-within:ring-lime/60">
        {/* Base layer: grayscale Before photograph */}
        <Image
          src={item.before}
          alt={item.beforeAlt}
          fill
          sizes="(max-width: 1023px) 92vw, 44vw"
          className="object-cover grayscale transition-transform duration-700 ease-out group-hover:scale-[1.035]"
        />

        {/* Revealed from the left: full-colour After photograph */}
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          {/* Eager: the layer is clipped at 0%, so lazy-loading would defer
              this image until the first drag and cause a visible pop-in. */}
          <Image
            src={item.after}
            alt={item.afterAlt}
            fill
            loading="eager"
            sizes="(max-width: 1023px) 92vw, 44vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" />
        </div>

        <span className="pointer-events-none absolute top-3 left-3 z-20 rounded-full border border-white/25 bg-ink/70 px-2.5 py-1 text-[0.56rem] font-semibold tracking-[0.16em] text-chalk/85 uppercase backdrop-blur-sm">
          Before
        </span>
        <span className="pointer-events-none absolute top-3 right-3 z-20 rounded-full border border-lime/45 bg-ink/70 px-2.5 py-1 text-[0.56rem] font-semibold tracking-[0.16em] text-lime uppercase backdrop-blur-sm">
          After
        </span>

        <div
          className="pointer-events-none absolute inset-y-0 z-10 w-px bg-lime/85 shadow-[0_0_20px_rgba(200,255,0,0.35)]"
          style={{ left: `${position}%` }}
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute top-1/2 z-20 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-lime bg-ink/95 text-lime shadow-[0_10px_30px_-10px_rgba(0,0,0,0.95)] transition-[transform,box-shadow] duration-300 group-hover:scale-105 group-has-[:focus-visible]:scale-110 group-has-[:focus-visible]:ring-2 group-has-[:focus-visible]:ring-lime/70 group-has-[:focus-visible]:ring-offset-2 group-has-[:focus-visible]:ring-offset-ink"
          style={{ left: `clamp(1.25rem, ${position}%, calc(100% - 1.25rem))` }}
          aria-hidden="true"
        >
          <ChevronLeft size={13} strokeWidth={2.4} aria-hidden="true" />
          <ChevronRight size={13} strokeWidth={2.4} aria-hidden="true" />
        </span>

        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          aria-label={`Compare before and after for ${item.title}`}
          aria-valuetext={`${position}% of the after image visible`}
          className="absolute inset-0 z-30 h-full w-full cursor-ew-resize appearance-none bg-transparent opacity-0 [touch-action:pan-y]"
        />
      </div>

      <figcaption className="flex flex-1 flex-col items-center px-4 py-4 text-center sm:py-5">
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          <span className="rounded-full border border-lime/30 bg-lime/8 px-2.5 py-1 text-[0.56rem] font-semibold tracking-[0.14em] text-lime uppercase">
            {item.category}
          </span>
          {item.extraCategory && (
            <span className="rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-1 text-[0.56rem] font-semibold tracking-[0.14em] text-ash uppercase">
              {item.extraCategory}
            </span>
          )}
        </div>
        <h3 className="mt-2.5 font-display text-[1.15rem] leading-tight tracking-wide text-chalk sm:text-[1.3rem]">
          {item.title}
        </h3>
        <p className="mt-1.5 max-w-[34ch] text-[0.72rem] leading-relaxed text-ash">
          {item.description}
        </p>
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
        <div data-reveal className="reveal mx-auto max-w-2xl text-center">
          <h2 className="display-lg text-chalk">
            Real Fitness{" "}
            <span className="text-lime">Transformations</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[0.86rem] leading-relaxed text-ash">
            Every transformation begins with a decision. Explore the journey
            from where it started to where dedication can take you.
          </p>
        </div>

        <div className="mt-9 grid gap-4 sm:gap-5 lg:grid-cols-2">
          {transformations.map((item, index) => (
            <div
              key={item.id}
              data-reveal
              className="reveal"
              style={
                { "--reveal-delay": `${index * 80}ms` } as React.CSSProperties
              }
            >
              <BeforeAfterCard item={item} />
            </div>
          ))}
        </div>

        <p className="mx-auto mt-6 max-w-3xl text-center text-[0.62rem] leading-relaxed text-ash/80">
          Illustrative transformations for demonstration only. They do not
          represent verified member results, timelines, or measurements.
        </p>
      </div>
    </section>
  );
}
