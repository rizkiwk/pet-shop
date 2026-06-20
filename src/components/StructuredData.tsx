import { siteConfig } from "@/data/site";

/**
 * Emits JSON-LD structured data so search engines understand this is a local
 * pet store — helping the shop's name, address, and phone show up richly in
 * Google. All values come from src/data/site.ts.
 */
export function StructuredData() {
  const url = process.env.SITE_URL ?? "https://pawsomepets.com";

  // Best-effort parse of "128 Maple Street, Springfield, IL 62704".
  const parts = siteConfig.contact.address.split(",").map((s) => s.trim());
  const [street, locality, regionPostal] = parts;
  const [region, postalCode] = (regionPostal ?? "").split(/\s+/).filter(Boolean);

  const address =
    parts.length >= 3
      ? {
          "@type": "PostalAddress",
          streetAddress: street,
          addressLocality: locality,
          addressRegion: region,
          postalCode,
        }
      : { "@type": "PostalAddress", streetAddress: siteConfig.contact.address };

  const data = {
    "@context": "https://schema.org",
    "@type": "PetStore",
    name: siteConfig.name,
    description: siteConfig.description,
    telephone: siteConfig.contact.phone,
    email: siteConfig.contact.email,
    url,
    image: `${url}/icon.svg`,
    address,
  };

  return (
    <script
      type="application/ld+json"
      // Content is built from trusted config, not user input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
