import { ArrowUp, Clock, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { navLinks, site } from "@/lib/site";

const membershipLinks = [
  "Daily Pass",
  "Monthly Plan",
  "Half-Yearly Plan",
  "Annual Plan",
];

const programLinks = [
  "Strength Training",
  "Cardio Training",
  "Zumba",
  "Yoga & Conditioning",
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#060706]">
      <div
        className="grid-lines pointer-events-none absolute inset-0 opacity-30"
        aria-hidden="true"
      />
      <div className="container-gm relative">
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-16">
          <div className="sm:col-span-2 lg:col-span-4 lg:pr-8">
            <Logo />
            <p className="mt-5 max-w-xs font-display text-[1.15rem] leading-tight tracking-wide text-chalk">
              Your Fitness. Your Strength. Your Journey.
            </p>
            <p className="mt-4 max-w-xs text-[0.82rem] leading-[1.8] text-ash">
              {site.addressShort}, Uttar Pradesh. A unisex gym and fitness
              studio with strength, cardio, Zumba, yoga and personal training.
            </p>
            <div className="mt-5 flex gap-2">
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`GOOD SHAPE on Instagram (${site.instagramHandle})`}
                className="flex h-9 w-9 items-center justify-center border border-white/10 text-ash transition-colors hover:border-lime hover:text-lime"
              >
                <InstagramIcon size={15} />
              </a>
            </div>
            <p className="mt-3 text-[0.54rem] tracking-[0.12em] text-ash/85 uppercase">
              {site.instagramHandle}
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-sm tracking-[0.12em] text-chalk">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.slice(0, 7).map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[0.76rem] text-ash transition-colors hover:text-lime"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-sm tracking-[0.12em] text-chalk">
              Membership
            </h3>
            <ul className="mt-4 space-y-2.5">
              {membershipLinks.map((label) => (
                <li key={label}>
                  <a
                    href="#membership"
                    className="text-[0.76rem] text-ash transition-colors hover:text-lime"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-sm tracking-[0.12em] text-chalk">
              Programs
            </h3>
            <ul className="mt-4 space-y-2.5">
              {programLinks.map((label) => (
                <li key={label}>
                  <a
                    href="#facilities"
                    className="text-[0.76rem] text-ash transition-colors hover:text-lime"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-sm tracking-[0.12em] text-chalk">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-[0.74rem] leading-relaxed text-ash">
              <li>
                <a
                  href={site.phoneHref}
                  className="flex items-start gap-2 transition-colors hover:text-lime"
                >
                  <Phone size={13} className="mt-0.5 shrink-0 text-lime" aria-hidden="true" />
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={site.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 transition-colors hover:text-lime"
                >
                  <MapPin size={13} className="mt-0.5 shrink-0 text-lime" aria-hidden="true" />
                  <span>{site.address}</span>
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Clock size={13} className="mt-0.5 shrink-0 text-lime" aria-hidden="true" />
                <span>
                  {site.hours.map((entry, index) => (
                    <span key={entry.day}>
                      {entry.day}: {entry.time}
                      {index < site.hours.length - 1 ? <br /> : null}
                    </span>
                  ))}
                </span>
              </li>
              <li>
                <a
                  href={site.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 transition-colors hover:text-lime"
                >
                  <InstagramIcon size={13} className="mt-0.5 shrink-0 text-lime" />
                  {site.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-white/8 py-6 pb-24 sm:flex-row sm:items-center sm:pb-6">
          <p className="text-[0.63rem] leading-relaxed text-ash/85">
            © {new Date().getFullYear()} GOOD SHAPE (Health &amp; Fitness
            Studio). All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <span className="text-[0.58rem] font-semibold tracking-[0.14em] text-ash/85 uppercase">
              Maharaj Nagar · Lakhimpur Kheri
            </span>
            <a
              href="#home"
              aria-label="Back to top"
              className="flex h-9 w-9 items-center justify-center border border-white/12 text-chalk transition-colors hover:border-lime hover:bg-lime hover:text-ink"
            >
              <ArrowUp size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
