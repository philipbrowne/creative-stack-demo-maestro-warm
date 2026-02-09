import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { client, isSanityConfigured } from "@/sanity/client";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import { ServiceIcon, uiIcons } from "@/lib/icons";

// Lazy-load below-fold components to reduce initial JS bundle and improve LCP
// These components are not visible until user scrolls past the hero
const FoundersPromo = dynamic(() => import("@/components/FoundersPromo"), {
  ssr: true, // Keep SSR for SEO
  loading: () => (
    <div className="py-32">
      <div className="h-80 animate-pulse rounded-2xl bg-surface-secondary" />
    </div>
  ),
});

const BigContact = dynamic(() => import("@/components/BigContact"), {
  ssr: true, // Keep SSR for SEO
  loading: () => (
    <div className="py-section-lg">
      <div className="mx-auto h-96 max-w-2xl animate-pulse rounded-2xl bg-surface-secondary" />
    </div>
  ),
});

export const metadata: Metadata = {
  title: siteConfig.title,
  description: siteConfig.bio,
  alternates: {
    canonical: siteConfig.url,
  },
};

// ISR: Revalidate every minute for fresh content
export const revalidate = 60;

// GROQ Queries
const siteSettingsQuery = `*[_type == "siteSettings"][0]{
  siteName,
  tagline,
  bio,
  location,
  contactEmail,
  socialLinks,
  defaultTheme,
  "ogImage": ogImage.asset->url,
  heroImage {
    asset->{
      _id,
      url,
      metadata {
        lqip
      }
    },
    alt
  },
  heroVideo,
  footerText
}`;

const featuredServicesQuery = `*[_type == "service" && featured == true && isActive == true] | order(order asc)[0...3]{
  _id,
  title,
  slug,
  icon,
  shortDescription,
  features,
  pricing
}`;

// Types for Sanity data
interface SanitySiteSettings {
  siteName?: string;
  tagline?: string;
  bio?: string;
  location?: string;
  contactEmail?: string;
  socialLinks?: {
    github?: string;
    linkedin?: string;
    instagram?: string;
    twitter?: string;
    youtube?: string;
    tiktok?: string;
  };
  defaultTheme?: string;
  ogImage?: string;
  heroImage?: {
    asset?: {
      _id: string;
      url: string;
      metadata?: {
        lqip?: string;
      };
    };
    alt?: string;
  };
  heroVideo?: string;
  footerText?: string;
}

interface SanityService {
  _id: string;
  title: string;
  slug: { current: string };
  icon?: string;
  shortDescription: string;
  features?: string[];
  pricing?: {
    type: string;
    amount?: number;
    currency?: string;
    unit?: string;
  };
}

async function getHomePageData() {
  if (!isSanityConfigured()) {
    return { settings: null, services: [] };
  }

  const [settings, services] = await Promise.all([
    client.fetch<SanitySiteSettings>(siteSettingsQuery),
    client.fetch<SanityService[]>(featuredServicesQuery),
  ]);

  return { settings, services };
}

export default async function HomePage() {
  const { settings, services } = await getHomePageData();

  // Use Sanity data if available, otherwise fall back to siteConfig
  const heroName = settings?.siteName || siteConfig.name;
  const heroTagline = settings?.tagline || siteConfig.tagline;
  const heroLocation = settings?.location || siteConfig.location;

  // Default services if none from Sanity
  const defaultServices = [
    {
      _id: "teaching",
      title: "Teaching",
      slug: { current: "teaching" },
      icon: "book-open",
      shortDescription: "Private lessons and group workshops",
    },
    {
      _id: "coaching",
      title: "Coaching",
      slug: { current: "coaching" },
      icon: "users",
      shortDescription: "One-on-one mentorship and guidance",
    },
    {
      _id: "consulting",
      title: "Consulting",
      slug: { current: "consulting" },
      icon: "presentation",
      shortDescription: "Professional expertise and strategy",
    },
  ];

  const displayServices = services.length > 0 ? services : defaultServices;

  return (
    <>
      {/* Hero Section - structure matching web-portfolio */}
      <Hero
        name={heroName}
        tagline={heroTagline}
        location={heroLocation}
        primaryCta="About Me"
        primaryHref="/about"
        secondaryCta="View Services"
        secondaryHref="/services"
      />

      {/* Featured Services Section */}
      <Section
        id="services"
        className="py-section-md border-t border-stroke-subtle"
      >
        {/* Visually hidden H2 for accessibility - maintains heading hierarchy */}
        <h2 className="sr-only">Featured Services</h2>
        <div className="grid gap-12 md:grid-cols-3">
          {displayServices.map((service) => (
            <div key={service._id} className="group text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-stroke transition-colors group-hover:border-[var(--border-hover)]">
                <span className="text-content-secondary transition-colors group-hover:text-[var(--primary)]">
                  <ServiceIcon name={service.icon} className="h-7 w-7" />
                </span>
              </div>
              <h3 className="mb-2 font-serif text-xl text-content">
                {service.title}
              </h3>
              <p className="text-sm text-content-secondary">
                {service.shortDescription}
              </p>
            </div>
          ))}
        </div>

        {/* View all services link */}
        <div className="mt-12 text-center">
          <Link
            href="/services"
            className="inline-flex min-h-[44px] items-center gap-2 px-3 text-sm font-medium uppercase tracking-widest text-content-secondary transition-colors hover:text-[var(--primary)]"
          >
            View All Services
            <uiIcons.arrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Section>

      {/* Founders Promo Section - Component has built-in py-32 spacing */}
      <FoundersPromo
        title="The Founders Club"
        subtitle="Join an exclusive group of founding members and shape the future of our creative platform. Get a professionally designed portfolio website that you own completely."
        spotsLeft={3}
        ctaText="Inquire"
        ctaHref="#contact"
      />

      {/* CTA Section - BigContact with parallax */}
      <Section className="py-section-lg">
        <BigContact
          id="contact"
          title="Let's Work Together"
          subtitle="Whether you're looking for coaching, teaching, or consulting services, I'd love to hear from you."
          showAvailability={true}
          availabilityText="Available for bookings"
          showLocation={true}
          enableParallax={true}
        />
      </Section>
    </>
  );
}
