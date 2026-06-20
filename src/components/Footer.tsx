import Link from "next/link";
import { PawPrint, Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";
import { siteConfig } from "@/data/site";

const socialIcons = {
  facebook: Facebook,
  instagram: Instagram,
  twitter: Twitter,
} as const;

export function Footer() {
  const year = 2024; // Update yearly, or swap for `new Date().getFullYear()`.

  return (
    <footer className="mt-20 border-t border-slate-200 bg-white">
      <div className="container-x grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div className="sm:col-span-2 lg:col-span-1">
          <Link href="/" className="flex items-center gap-2 text-lg font-extrabold text-slate-900">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 text-white">
              <PawPrint className="h-5 w-5" />
            </span>
            {siteConfig.name}
          </Link>
          <p className="mt-3 max-w-xs text-sm text-slate-500">{siteConfig.description}</p>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-900">
            Explore
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-slate-500 transition hover:text-brand-700">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-900">
            Contact
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-500">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
              {siteConfig.contact.address}
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-brand-600" />
              <a href={`tel:${siteConfig.contact.phone}`} className="hover:text-brand-700">
                {siteConfig.contact.phone}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-brand-600" />
              <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-brand-700">
                {siteConfig.contact.email}
              </a>
            </li>
          </ul>
        </div>

        {/* Hours + socials */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-900">
            Opening hours
          </h3>
          <ul className="mt-4 space-y-1 text-sm text-slate-500">
            {siteConfig.hours.map((h) => (
              <li key={h.day} className="flex justify-between gap-4">
                <span>{h.day}</span>
                <span className="text-slate-400">{h.time}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex gap-3">
            {Object.entries(siteConfig.socials).map(([key, url]) => {
              if (!url) return null;
              const Icon = socialIcons[key as keyof typeof socialIcons];
              return (
                <a
                  key={key}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={key}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition hover:border-brand-400 hover:text-brand-700"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-6 text-sm text-slate-400 sm:flex-row">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p>Made with care for happy pets 🐾</p>
        </div>
      </div>
    </footer>
  );
}
