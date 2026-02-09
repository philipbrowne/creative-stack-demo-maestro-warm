"use client";

import Link from "next/link";
import { m } from "framer-motion";
import { Check } from "lucide-react";

export interface PricingTier {
  /** Tier name */
  name: string;
  /** Short description */
  description: string;
  /** Price (number or string like "Custom") */
  price: number | string;
  /** Price suffix (e.g., "/month", "/session") */
  priceSuffix?: string;
  /** Original price for comparison (strikethrough) */
  originalPrice?: number;
  /** List of features included */
  features: string[];
  /** CTA button text */
  ctaText?: string;
  /** CTA link */
  ctaHref?: string;
  /** Whether this is the recommended/featured tier */
  featured?: boolean;
  /** Badge text (e.g., "Most Popular", "Best Value") */
  badge?: string;
}

export interface FoundersPricingProps {
  /** Array of pricing tiers */
  tiers: PricingTier[];
  /** Section title */
  title?: string;
  /** Section subtitle */
  subtitle?: string;
  /** Show founding member discount */
  showFoundersDiscount?: boolean;
  /** Founders discount percentage */
  foundersDiscount?: number;
  /** Additional CSS classes */
  className?: string;
}

/**
 * FoundersPricing - Pricing cards with founders discount
 * Uses web-portfolio typography patterns
 */
export default function FoundersPricing({
  tiers,
  title = "Simple, Transparent Pricing",
  subtitle = "Investment",
  showFoundersDiscount = true,
  foundersDiscount = 20,
  className = "",
}: FoundersPricingProps) {
  return (
    <div className={className}>
      {/* Header */}
      <div className="mb-12 text-center">
        {subtitle && (
          <p className="mb-2 font-mono text-sm uppercase tracking-widest text-[var(--primary)]">
            {subtitle}
          </p>
        )}
        {title && (
          <h2 className="font-serif text-3xl font-bold text-content md:text-4xl lg:text-5xl">
            {title}
          </h2>
        )}
        {showFoundersDiscount && (
          <p className="mt-4 text-content-secondary">
            Founding members receive{" "}
            <span className="font-semibold text-[var(--primary)]">
              {foundersDiscount}% off
            </span>{" "}
            all packages
          </p>
        )}
      </div>

      {/* Pricing Grid */}
      <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2 lg:grid-cols-3">
        {tiers.map((tier, index) => (
          <PricingCard
            key={tier.name}
            tier={tier}
            index={index}
            showFoundersDiscount={showFoundersDiscount}
            foundersDiscount={foundersDiscount}
          />
        ))}
      </div>
    </div>
  );
}

function PricingCard({
  tier,
  index,
  showFoundersDiscount,
  foundersDiscount,
}: {
  tier: PricingTier;
  index: number;
  showFoundersDiscount: boolean;
  foundersDiscount: number;
}) {
  const discountedPrice =
    typeof tier.price === "number" && showFoundersDiscount
      ? Math.round(tier.price * (1 - foundersDiscount / 100))
      : tier.price;

  return (
    <m.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className={`relative flex flex-col rounded-2xl border p-6 transition-all duration-300 md:p-8 ${
        tier.featured
          ? "border-[var(--primary)] bg-gradient-to-b from-[rgba(var(--primary-rgb),0.1)] to-transparent shadow-[0_0_30px_rgba(var(--primary-rgb),0.15)]"
          : "border-stroke-subtle bg-surface-secondary hover:border-stroke"
      }`}
    >
      {/* Badge */}
      {tier.badge && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="inline-flex items-center rounded-full bg-[var(--primary)] px-3 py-1 text-xs font-semibold text-black">
            {tier.badge}
          </span>
        </div>
      )}

      {/* Tier name & description */}
      <div className="mb-6">
        <h3 className="font-serif text-xl font-bold text-content">
          {tier.name}
        </h3>
        <p className="mt-1 text-sm text-content-muted">{tier.description}</p>
      </div>

      {/* Price */}
      <div className="mb-6">
        <div className="flex items-baseline gap-2">
          {typeof discountedPrice === "number" ? (
            <>
              <span className="font-serif text-4xl font-bold text-content">
                ${discountedPrice}
              </span>
              {tier.priceSuffix && (
                <span className="text-content-muted">{tier.priceSuffix}</span>
              )}
            </>
          ) : (
            <span className="font-serif text-4xl font-bold text-content">
              {discountedPrice}
            </span>
          )}
        </div>

        {/* Original price (strikethrough) */}
        {showFoundersDiscount && typeof tier.price === "number" && (
          <p className="mt-1 text-sm text-content-muted">
            <span className="line-through">${tier.price}</span>
            <span className="ml-2 text-[var(--primary)]">
              Save ${tier.price - (discountedPrice as number)}
            </span>
          </p>
        )}
      </div>

      {/* Features */}
      <ul className="mb-8 flex-1 space-y-3">
        {tier.features.map((feature, i) => (
          <li key={i} className="flex items-start gap-3">
            <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-[var(--primary)]" />
            <span className="text-sm text-content-secondary">{feature}</span>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <Link
        href={tier.ctaHref || "/contact"}
        className={`inline-flex items-center justify-center rounded-full px-6 py-3 font-semibold transition-all duration-300 ${
          tier.featured
            ? "bg-[var(--primary)] text-surface hover:opacity-90"
            : "border border-stroke text-content hover:border-[var(--primary)] hover:text-[var(--primary)]"
        }`}
      >
        {tier.ctaText || "Get Started"}
      </Link>
    </m.div>
  );
}

/**
 * Preset: Standard 3-tier pricing for creative services
 */
FoundersPricing.Creative = function CreativePricing({
  className = "",
}: {
  className?: string;
}) {
  const tiers: PricingTier[] = [
    {
      name: "Single Session",
      description: "Perfect for one-time coaching or consultation",
      price: 150,
      priceSuffix: "/session",
      features: [
        "60-minute session",
        "Personalized feedback",
        "Action items & next steps",
        "Email follow-up",
      ],
      ctaText: "Book Session",
    },
    {
      name: "Package",
      description: "Ideal for ongoing development",
      price: 500,
      priceSuffix: "/month",
      features: [
        "4 sessions per month",
        "Priority scheduling",
        "Between-session support",
        "Resource library access",
        "Progress tracking",
      ],
      ctaText: "Get Started",
      featured: true,
      badge: "Most Popular",
    },
    {
      name: "Intensive",
      description: "Deep-dive transformation",
      price: 1200,
      features: [
        "8 sessions over 6 weeks",
        "Custom curriculum",
        "Unlimited email support",
        "Video recordings",
        "Certificate of completion",
      ],
      ctaText: "Apply Now",
    },
  ];

  return <FoundersPricing tiers={tiers} className={className} />;
};
