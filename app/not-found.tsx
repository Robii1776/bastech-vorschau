import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon, PhoneIcon } from "@/components/Icons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Seite nicht gefunden",
  robots: { index: false, follow: true },
  alternates: { canonical: null },
};

const routes = [
  { href: "/verpackungsmaschinen/", label: "Cyklop-Verpackungsmaschinen", text: "Umreifen, Wickeln, Verschliessen, Kleben" },
  { href: "/leistungen/", label: "Service und Reparaturen", text: "Für Maschinen aller Fabrikate" },
  { href: "/occasionen/", label: "Occasionen und Ersatzteile", text: "Das frühere Produktverzeichnis" },
  { href: "/kontakt/", label: "Kontakt", text: "Anfrage oder Offerte" },
];

export default function NotFound() {
  return (
    <section className="mx-auto max-w-[1320px] px-5 pb-24 pt-12 sm:px-8 md:pt-20">
      <h1 className="max-w-[16ch] text-4xl sm:text-6xl">Diese Seite gibt es nicht mehr.</h1>
      <p className="mt-6 max-w-[54ch] text-[17px] leading-relaxed text-ink-soft">
        Vielleicht stammt der Link von unserer früheren Website. Hier geht es weiter, oder Sie rufen
        uns direkt an.
      </p>

      <ul className="mt-10 grid max-w-[880px] divide-y divide-line border-y border-line">
        {routes.map((r) => (
          <li key={r.href}>
            <Link
              href={r.href}
              className="group grid gap-1 py-5 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-6"
            >
              <span>
                <span className="block text-lg font-bold [font-stretch:112%] transition-colors duration-200 group-hover:text-brand">
                  {r.label}
                </span>
                <span className="block text-[15px] text-ink-soft">{r.text}</span>
              </span>
              <ArrowRightIcon
                size={18}
                className="hidden text-brand transition-transform duration-200 group-hover:translate-x-1 sm:block"
              />
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-10 flex flex-wrap gap-3">
        {site.contacts.map((c) => (
          <a
            key={c.short}
            href={c.href}
            className="pressable flex items-center gap-3 rounded-md border border-line bg-white px-5 py-3.5 text-brand-deep hover:border-brand/40"
          >
            <PhoneIcon size={17} />
            <span className="leading-tight">
              <span className="block text-[12px] font-semibold text-brand">{c.short}</span>
              <span className="tabular-nums block text-[16px] font-bold">{c.phone}</span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
