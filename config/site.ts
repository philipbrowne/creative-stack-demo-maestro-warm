/**
 * Site Configuration - Single Source of Truth
 *
 * This file defines all site-wide configuration including:
 * - Site identity (name, title, bio, location)
 * - Social/contact links
 * - Navigation structure
 * - Default color theme
 *
 * All components should import from this file rather than
 * hardcoding values, ensuring consistency across the site.
 */

import type { ThemeId } from "./themes";

export interface NavItem {
  label: string;
  href: string;
  /** Whether this is an external link */
  external?: boolean;
  /** Icon name for navigation item */
  icon?: string;
  /** Child navigation items for dropdowns */
  children?: NavItem[];
}

export interface SocialLinks {
  github?: string;
  linkedin?: string;
  instagram?: string;
  twitter?: string;
  youtube?: string;
  tiktok?: string;
  spotify?: string;
  imdb?: string;
  email: string;
  phone?: string;
}

export interface SiteConfig {
  /** Full name of the site owner/artist */
  name: string;
  /** Site title for SEO and browser tab */
  title: string;
  /** Short bio/tagline for the site */
  bio: string;
  /** Tagline for hero and meta descriptions */
  tagline?: string;
  /** Role/profession (e.g., "Actor, Musician, Director") */
  role?: string[];
  /** Location for display purposes */
  location: string;
  /** Social and contact links */
  links: SocialLinks;
  /** Navigation items for the 7 core routes */
  nav: NavItem[];
  /** Base URL for the site (used in metadata) */
  url: string;
  /** Default OG image path */
  ogImage?: string;
  /** Default color theme */
  theme?: ThemeId;
  /** URL to downloadable resume PDF */
  resumeUrl?: string;
  /** Custom label for home nav item */
  homeLabel?: string;
  /** Show social links in navigation */
  showSocialInNav?: boolean;
}

/**
 * Main site configuration object
 * Update these values for each client deployment
 */
export const siteConfig: SiteConfig = {
  name: "Sofia Martinez",
  title: "Sofia Martinez | Creative Professional",
  bio: "Award-winning cellist Sofia Martinez is recognized for her expressive interpretations and dynamic stage presence. Based in Chicago, she has performed as a soloist and chamber musician in major concert halls across North America and Europe. Her playing is often described as having a commanding lyrical depth and a rich, honeyed tone that resonates with both modern and classical audiences.\n\nSofia began her musical studies at age six and later earned her Master of Music from the Juilliard School. Since then, her career has been marked by high-profile achievements, including winning the International Tchaikovsky Competition in 2018. She has appeared as a soloist with the Berlin Philharmonic and is a founding member of the Aurelia String Quartet, which focuses on championing contemporary Latin American composers.\n\nHer latest album, Echoes of the Soul, features a collection of solo suites and neo-classical arrangements that debuted at the top of the classical charts. Beyond the concert stage, Sofia is a dedicated educator who leads masterclasses and works with youth orchestras to improve access to music education. When she isn't touring, she continues to develop new programs that bridge traditional repertoire with modern innovation.",
  tagline: "Cellist & Chamber Musician",
  role: ["Cellist","Chamber Musician"],
  location: "Chicago, IL",
  url: "https://maestro-warm.vercel.app",
  ogImage: "/images/og-image.jpg",
  theme: "forest-gold", // 60 themes available - see config/themes.ts
  resumeUrl: "/resume.pdf", // Add your resume PDF to /public/resume.pdf
  homeLabel: undefined, // Custom home label (defaults to "Home")
  showSocialInNav: false,
  links: {
    github: undefined,
    linkedin: undefined,
    instagram: undefined,
    twitter: undefined,
    youtube: undefined,
    tiktok: undefined,
    spotify: undefined,
    imdb: undefined,
    email: "demo@creative-stack.dev",
    phone: undefined,
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Events", href: "/events" },
    { label: "Listen", href: "/listen" },
    { label: "Gallery", href: "/gallery" },
    { label: "Services", href: "/services" },
    { label: "Credits", href: "/credits" },
  ],
};

/**
 * Helper to get contact nav item
 */
export const getContactNav = (): NavItem => ({
  label: "Contact",
  href: `mailto:${siteConfig.links.email}`,
});

/**
 * Filter nav items for display (excluding specific routes if needed)
 */
export const getMainNavItems = (): NavItem[] => {
  return siteConfig.nav;
};
