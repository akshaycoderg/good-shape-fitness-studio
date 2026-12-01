import { ArrowUpRight, Quote } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { reviews, site } from "@/lib/site";

function GoogleWord() {
  return (
    <span className="font-display text-lg tracking-wide" aria-label="Google">
      <span className="text-[#4285F4]">G</span>
      <span className="text-[#EA4335]">o</span>
      <span className="text-[#FBBC05]">o</span>
      <span className="text-[#4285F4]">g</span>
      <span className="text-[#34A853]">l</span>
      <span className="text-[#EA4335]">e</span>
    </span>
  );
}

export function Reviews() {
  return (
    <section id="reviews" className="relative overflow-hidden bg-ink">
      <div
        className="pointer-events-none absolute bottom-0 left-0 h-[26rem] w-[26rem] rounded-full bg-lime/6 blur-[130px]"
        aria-hidden="true"
      />
      <div className="container-gm section-space relative">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div data-reveal className="reveal lg:col-span-7">
            <SectionHeading
              eyebrow="Member reviews"
              title={
                <>
                  What Our
                  <br />
                  <span className="text-lime">Members Say.</span>
                </>
              }
              intro="Genuine feedback from members, shared publicly on Google."
            />
          </div>

          <div
            data-reveal
            className="reveal lg:col-span-5"
            style={{ "--reveal-delay": "100ms" } as React.CSSProperties}
          >
            <div className="relative border border-lime/25 bg-[linear-gradient(150deg,rgba(200,255,0,0.08),rgba(15,17,14,0.9)_55%)] p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[0.56rem] font-semibold tracking-[0.2em] text-ash uppercase">
                    Google reviews
                  </p>
                  <p className="mt-3 font-display text-[2rem] leading-none tracking-tight text-chalk">
                    Member Feedback
                  </p>
                  <p className="mt-2 max-w-[18ch] text-[0.7rem] leading-relaxed text-ash">
                    Real reviews shared publicly on Google.
                  </p>
                </div>
                <div className="border border-white/12 bg-white/[0.04] px-2.5 py-2">
                  <GoogleWord />
                </div>
              </div>

              <a
                href={site.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-lime btn-sm mt-6 w-full"
              >
                Find us on Google Maps
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <p className="mt-3 text-center text-[0.58rem] leading-relaxed text-ash/85">
                Opens a Google Maps search for GOOD SHAPE
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {reviews.map((review, index) => (
            <figure
              key={review.name}
              data-reveal
              className="reveal group relative flex h-full flex-col border border-white/10 bg-panel p-6 transition-colors duration-300 hover:border-lime/35"
              style={
                { "--reveal-delay": `${index * 70}ms` } as React.CSSProperties
              }
            >
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 border border-white/12 px-2 py-1 text-[0.5rem] font-semibold tracking-[0.14em] text-ash/90 uppercase">
                  Google review
                </span>
              </div>
              <Quote
                size={24}
                className="mt-5 text-lime/30"
                aria-hidden="true"
              />
              <blockquote className="mt-3 flex-1 text-[0.86rem] leading-[1.8] text-chalk/78">
                {review.quote}
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3 border-t border-white/8 pt-4">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] font-display text-[0.7rem] tracking-wide text-lime">
                  {review.initials}
                </span>
                <div>
                  <p className="text-[0.68rem] font-semibold tracking-[0.04em] text-chalk/80">
                    {review.name}
                  </p>
                  <p className="mt-0.5 text-[0.56rem] tracking-[0.08em] text-ash/85 uppercase">
                    Review on Google
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-6 text-[0.62rem] leading-relaxed text-ash/85">
          These reviews are reproduced from Google Reviews. No rating or review
          count is displayed because none was supplied.
        </p>
      </div>
    </section>
  );
}
