/**
 * ============================================================================
 *  SITE CONFIGURATION — edit this file to update store-wide info everywhere.
 * ============================================================================
 *  Anything here (name, phone, address, hours, social links) is used across
 *  the whole site. Change it once and it updates the header, footer, contact
 *  page, and page metadata automatically. No need to touch any component code.
 */

export const siteConfig = {
  /** Store name — shown in the logo, footer, and browser tab. */
  name: "Pawsome Pets",

  /** Short tagline used in the hero and metadata. */
  tagline: "Everything your furry friend needs",

  /** One-line description used for SEO / social sharing. */
  description:
    "Your friendly neighborhood pet shop — quality food, toys, and supplies for dogs, cats, birds, fish, and small pets.",

  /** Contact details — also used on the Contact page. */
  contact: {
    phone: "(555) 012-3456",
    email: "hello@pawsomepets.com",
    /** Used to build the Google Maps embed on the Contact page. */
    address: "128 Maple Street, Springfield, IL 62704",
  },

  /** Opening hours — add or edit rows freely; they render as a table. */
  hours: [
    { day: "Monday – Friday", time: "9:00 AM – 7:00 PM" },
    { day: "Saturday", time: "9:00 AM – 6:00 PM" },
    { day: "Sunday", time: "11:00 AM – 4:00 PM" },
  ],

  /** Social links — leave a value empty ("") to hide that icon. */
  socials: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    twitter: "https://twitter.com",
  },

  /** Main navigation links. Order here = order in the menu. */
  nav: [
    { label: "Home", href: "/" },
    { label: "Products", href: "/products" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
