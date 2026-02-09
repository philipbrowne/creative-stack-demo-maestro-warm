"use client";

import { CheckCircle2 } from "lucide-react";

/**
 * Hardcoded spots counter
 * Update this number manually when spots are claimed
 * This creates urgency and is intentionally not dynamic
 */
const HARDCODED_SPOTS_LEFT = 3;

const FOUNDERS_BENEFITS = [
  "Custom-designed portfolio website",
  "Mobile-optimized responsive design",
  "SEO setup & Google indexing",
  "Contact form integration",
  "Social media links",
  "Lifetime ownership of code",
  "Free deployment on Vercel",
  "30-day post-launch support",
];

export interface FoundersPromoProps {
  title?: string;
  subtitle?: string;
  /** Override the hardcoded spots left (use sparingly) */
  spotsLeft?: number;
  ctaText?: string;
  ctaHref?: string;
  /** Benefits list */
  benefits?: string[];
}

/**
 * Smooth scroll handler for anchor links
 */
function handleSmoothScroll(
  e: React.MouseEvent<HTMLAnchorElement>,
  href: string,
) {
  if (href.startsWith("#")) {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
}

/**
 * FoundersPromo - Gold Border Card with 2-column layout
 * Left: Title, subtitle, CTA | Right: What You Get list
 * py-32 spacing for "expensive" breathing room
 */
export default function FoundersPromo({
  title = "The Founders Club",
  subtitle = "Join an exclusive group of founding members and shape the future of our creative platform. Get a professionally designed portfolio website that you own completely.",
  spotsLeft = HARDCODED_SPOTS_LEFT,
  ctaText = "Inquire",
  ctaHref = "#contact",
  benefits = FOUNDERS_BENEFITS,
}: FoundersPromoProps) {
  return (
    <section className="py-32">
      <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-surface p-8 md:p-12">
        {/* 2-Column Grid: Text Left, List Right - Stacks on mobile */}
        <div className="relative z-10 grid gap-10 md:grid-cols-2 md:gap-16">
          {/* Left Column - Title, Subtitle, CTA */}
          <div className="flex flex-col">
            {/* Limited Availability Badge */}
            <span className="mb-6 inline-flex w-fit items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              Limited Availability
            </span>

            {/* Title */}
            <h2 className="mb-4 font-serif text-3xl font-bold text-content md:text-4xl">
              {title}
            </h2>

            {/* Subtitle */}
            <p className="mb-6 text-muted-foreground">{subtitle}</p>

            {/* Spots Counter */}
            {spotsLeft > 0 && (
              <p className="mb-8 text-sm text-muted-foreground">
                Only{" "}
                <span className="font-semibold text-primary">{spotsLeft}</span>{" "}
                founding member spot
                {spotsLeft !== 1 ? "s" : ""} remaining
              </p>
            )}

            {/* CTA Button - Smooth scroll to #contact */}
            <div className="mt-auto">
              <a
                href={ctaHref}
                onClick={(e) => handleSmoothScroll(e, ctaHref)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-3 font-semibold text-black transition-all duration-300 hover:scale-105 hover:bg-primary/90"
              >
                {ctaText}
                <svg
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </a>
            </div>
          </div>

          {/* Right Column - What You Get List */}
          <div className="flex flex-col">
            <h3 className="mb-6 font-serif text-xl font-semibold text-content">
              What You Get
            </h3>
            <ul className="space-y-3">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
                  <span className="text-content-secondary">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer Hook - Ownership Message */}
        <div className="relative z-10 mt-10 border-t border-stroke-subtle pt-6 text-center">
          <p className="text-sm font-medium tracking-wide text-muted-foreground">
            No locked platforms. No monthly fees. You own everything.
          </p>
        </div>
      </div>
    </section>
  );
}

/**
 * Compact version for sidebar or smaller spaces
 */
FoundersPromo.Compact = function CompactPromo({
  spotsLeft = HARDCODED_SPOTS_LEFT,
  ctaHref = "#contact",
}: {
  spotsLeft?: number;
  ctaHref?: string;
}) {
  return (
    <a
      href={ctaHref}
      onClick={(e) => handleSmoothScroll(e, ctaHref)}
      className="group flex items-center gap-3 rounded-xl border border-primary/20 bg-surface p-4 transition-all hover:border-primary/40"
    >
      <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-primary font-serif text-xl font-bold text-surface">
        {spotsLeft}
      </div>
      <div className="flex-1">
        <p className="text-sm font-semibold text-content">The Founders Club</p>
        <p className="text-xs text-muted-foreground">
          {spotsLeft} spot{spotsLeft !== 1 ? "s" : ""} left at founding pricing
        </p>
      </div>
      <svg
        className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M8.25 4.5l7.5 7.5-7.5 7.5"
        />
      </svg>
    </a>
  );
};
