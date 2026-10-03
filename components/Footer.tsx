import Link from "next/link";
import { nav, site } from "@/lib/site";
import { asset } from "@/lib/asset";

export function Footer() {
  return (
    <footer className="bg-brand-deep text-on-brand">
      <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="text-xl font-bold">{site.name}</p>
            <p className="mt-2 max-w-[42ch] text-[15px] leading-relaxed text-on-brand/75">
              {site.claim}. Cyklop-Verpackungsmaschinen mit Service aus der Schweiz, dazu
              Wartung, Reparaturen und Ersatzteile für alle Fabrikate. Von {site.address.city} aus
              schweizweit im Einsatz.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={asset("/cyklop/cyklop-logo-white.webp")}
                alt="Cyklop"
                width={91}
                height={20}
                loading="lazy"
                className="h-5 w-auto"
              />
              <span className="text-[13px] text-on-brand/70">{site.partner.title}</span>
            </div>
            <p className="mt-4 tabular-nums text-[13px] text-on-brand/65">UID {site.uid} · AG seit {site.founded}</p>
          </div>

          <nav aria-label="Footer-Navigation">
            <p className="text-[13px] font-semibold uppercase tracking-wider text-on-brand/65">Seiten</p>
            <ul className="mt-4 space-y-2.5">
              {[...nav, { href: "/occasionen/", label: "Occasionen-Register" }].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[15px] text-on-brand/85 transition-colors duration-200 hover:text-on-brand"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-[13px] font-semibold uppercase tracking-wider text-on-brand/65">Kontakt</p>
            <ul className="mt-4 space-y-2.5 text-[15px] text-on-brand/85">
              <li>
                {site.address.street}, {site.address.zip} {site.address.city}
              </li>
              {site.contacts.map((c) => (
                <li key={c.short}>
                  <a href={c.href} className="group block transition-colors duration-200 hover:text-on-brand">
                    <span className="block text-[13px] text-on-brand/60">
                      {c.name}, {c.role}
                    </span>
                    <span className="tabular-nums font-semibold">{c.phone}</span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="transition-colors duration-200 hover:text-on-brand"
                >
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={site.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-200 hover:text-on-brand"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-on-brand/15 pt-6 text-[13px] text-on-brand/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. Alle Rechte vorbehalten.</p>
          <div className="flex gap-5">
            <Link href="/impressum/" className="hit transition-colors duration-200 hover:text-on-brand">
              Impressum
            </Link>
            <Link href="/datenschutz/" className="hit transition-colors duration-200 hover:text-on-brand">
              Datenschutz
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
