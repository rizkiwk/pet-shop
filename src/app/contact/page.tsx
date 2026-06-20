import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { ContactForm } from "@/components/ContactForm";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${siteConfig.name} — call, email, or visit our store.`,
};

export default function ContactPage() {
  const { contact, hours } = siteConfig;
  // Build a keyless Google Maps embed straight from the store address.
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
    contact.address,
  )}&output=embed`;

  return (
    <div className="container-x py-16">
      <SectionHeading
        eyebrow="Get in touch"
        title="We'd love to hear from you"
        subtitle="Questions about a product, your order, or your pet? Send us a message or visit the store."
      />

      <div className="mt-12 grid gap-10 lg:grid-cols-5">
        {/* Left: info */}
        <div className="space-y-6 lg:col-span-2">
          <InfoRow icon={Phone} title="Call us">
            <a href={`tel:${contact.phone}`} className="hover:text-brand-700">
              {contact.phone}
            </a>
          </InfoRow>
          <InfoRow icon={Mail} title="Email us">
            <a href={`mailto:${contact.email}`} className="hover:text-brand-700">
              {contact.email}
            </a>
          </InfoRow>
          <InfoRow icon={MapPin} title="Visit us">
            {contact.address}
          </InfoRow>
          <InfoRow icon={Clock} title="Opening hours">
            <ul className="space-y-1">
              {hours.map((h) => (
                <li key={h.day} className="flex justify-between gap-6">
                  <span>{h.day}</span>
                  <span className="text-slate-400">{h.time}</span>
                </li>
              ))}
            </ul>
          </InfoRow>
        </div>

        {/* Right: form */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-3">
          <ContactForm />
        </div>
      </div>

      {/* Map */}
      <div className="mt-12 overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
        <iframe
          title={`Map showing ${siteConfig.name}`}
          src={mapSrc}
          width="100%"
          height="360"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block w-full"
        />
      </div>
    </div>
  );
}

function InfoRow({
  icon: Icon,
  title,
  children,
}: {
  icon: typeof Phone;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <h3 className="text-sm font-bold text-slate-900">{title}</h3>
        <div className="mt-1 text-sm text-slate-600">{children}</div>
      </div>
    </div>
  );
}
