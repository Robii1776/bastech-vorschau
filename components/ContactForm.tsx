"use client";

import { Suspense, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { site } from "@/lib/site";

/**
 * Versand über Web3Forms. Der Access-Key ist öffentlich (er steckt in jedem
 * Formular) und erlaubt nur das Zustellen an die hinterlegte Adresse; er wird
 * beim Build als NEXT_PUBLIC_WEB3FORMS_KEY gesetzt. Fehlt er, öffnet das
 * Formular das E-Mail-Programm mit der fertig ausgefüllten Anfrage.
 */
const WEB3FORMS_ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "";

/** Schneller als ein Mensch tippen kann: sehr wahrscheinlich ein Bot */
const MIN_FILL_MS = 2500;

type Status = "idle" | "sending" | "success" | "mail" | "error";

const ANLIEGEN: Record<string, string> = {
  offerte: "Offerte Cyklop-Neumaschine",
  service: "Service / Reparatur",
  wartung: "Revision / Wartung",
  ersatzteile: "Ersatzteile",
  occasion: "Occasion kaufen oder verkaufen",
  sonderloesung: "Neuentwicklung / Sonderlösung",
};

const inputClass =
  "w-full rounded-md border border-line bg-white px-4 py-3 text-[15px] transition-colors duration-200 placeholder:text-ink-soft/60 focus:border-brand focus:outline-none";

function ContactFormInner() {
  const searchParams = useSearchParams();
  const betreff = searchParams.get("betreff") ?? "";
  const anliegen = ANLIEGEN[searchParams.get("anliegen") ?? ""] ?? "";
  const isOffer = anliegen === ANLIEGEN.offerte;
  const [status, setStatus] = useState<Status>("idle");
  const mountedAt = useRef(Date.now());

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const field = (name: string) => String(data.get(name) ?? "").trim();

    // Honeypot und Zeitfalle: Bots füllen versteckte Felder aus und senden sofort
    if (field("firmenname_check") || data.get("botcheck") || Date.now() - mountedAt.current < MIN_FILL_MS) {
      setStatus("success");
      return;
    }

    const subject = `Anfrage über die Website${field("anliegen") ? `: ${field("anliegen")}` : ""}`;
    const fields: [string, string][] = [
      ["Name", field("name")],
      ["Firma", field("firma")],
      ["E-Mail", field("email")],
      ["Telefon", field("telefon")],
      ["Anliegen", field("anliegen")],
      ["Dringlichkeit", field("dringlichkeit")],
      ["Maschine", field("maschine")],
    ];

    if (!WEB3FORMS_ACCESS_KEY) {
      const body = [
        ...fields.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`),
        "",
        field("nachricht"),
      ].join("\n");
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("mail");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject,
          from_name: site.name,
          botcheck: false,
          name: field("name"),
          firma: field("firma"),
          email: field("email"),
          telefon: field("telefon"),
          anliegen: field("anliegen"),
          dringlichkeit: field("dringlichkeit"),
          maschine: field("maschine"),
          nachricht: field("nachricht"),
        }),
      });
      const json = await res.json();
      if (json.success) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "mail") {
    return (
      <div className="rounded-lg border border-line bg-brand-tint p-8" role="status">
        <p className="text-xl font-bold text-brand-deep">Ihr E-Mail-Programm ist geöffnet.</p>
        <p className="mt-2 max-w-[48ch] text-[15px] leading-relaxed text-ink-soft">
          Die Anfrage ist dort fertig ausgefüllt, bitte nur noch senden. Hat sich nichts geöffnet?
          Schreiben Sie an{" "}
          <a href={`mailto:${site.email}`} className="font-medium text-brand">
            {site.email}
          </a>{" "}
          oder rufen Sie an:{" "}
          <a href={site.contacts[0].href} className="tabular-nums font-medium text-brand">
            {site.contacts[0].phone}
          </a>
          .
        </p>
      </div>
    );
  }

  if (status === "success") {
    return (
      <div className="rounded-lg border border-line bg-brand-tint p-8" role="status">
        <p className="text-xl font-bold text-brand-deep">Vielen Dank für Ihre Anfrage.</p>
        <p className="mt-2 max-w-[48ch] text-[15px] leading-relaxed text-ink-soft">
          Wir melden uns innert 24 Stunden bei Ihnen. In dringenden Fällen erreichen Sie uns
          direkt unter{" "}
          <a href={site.contacts[0].href} className="tabular-nums font-medium text-brand">
            {site.contacts[0].phone}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate={false}>
      <input
        type="text"
        name="firmenname_check"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />
      <input type="checkbox" name="botcheck" tabIndex={-1} className="hidden" aria-hidden="true" />

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="name" className="block text-[14px] font-semibold">
            Name *
          </label>
          <input id="name" name="name" type="text" required maxLength={120} autoComplete="name" className={inputClass} />
        </div>
        <div className="space-y-2">
          <label htmlFor="firma" className="block text-[14px] font-semibold">
            Firma
          </label>
          <input id="firma" name="firma" type="text" maxLength={160} autoComplete="organization" className={inputClass} />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="email" className="block text-[14px] font-semibold">
            E-Mail *
          </label>
          <input id="email" name="email" type="email" required maxLength={254} autoComplete="email" className={inputClass} />
        </div>
        <div className="space-y-2">
          <label htmlFor="telefon" className="block text-[14px] font-semibold">
            Telefon
          </label>
          <input id="telefon" name="telefon" type="tel" maxLength={40} autoComplete="tel" className={inputClass} />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="anliegen" className="block text-[14px] font-semibold">
            Anliegen *
          </label>
          <select id="anliegen" name="anliegen" required defaultValue={anliegen} className={inputClass}>
            <option value="" disabled>
              Bitte wählen …
            </option>
            {Object.values(ANLIEGEN).map((a) => (
              <option key={a}>{a}</option>
            ))}
            <option>Sonstiges</option>
          </select>
        </div>
        <div className="space-y-2">
          <label htmlFor="dringlichkeit" className="block text-[14px] font-semibold">
            Dringlichkeit
          </label>
          <select
            id="dringlichkeit"
            name="dringlichkeit"
            defaultValue="Planbar"
            className={inputClass}
          >
            <option>Notfall, Maschine steht</option>
            <option>Diese Woche</option>
            <option>Planbar</option>
          </select>
        </div>
      </div>

      {betreff && (
        <div className="space-y-2">
          <label htmlFor="maschine" className="block text-[14px] font-semibold">
            Maschine
          </label>
          <input
            id="maschine"
            name="maschine"
            type="text"
            maxLength={160}
            defaultValue={betreff.slice(0, 160)}
            className={inputClass}
          />
        </div>
      )}

      <div className="space-y-2">
        <label htmlFor="nachricht" className="block text-[14px] font-semibold">
          Nachricht *
        </label>
        <textarea
          id="nachricht"
          name="nachricht"
          rows={5}
          required
          maxLength={5000}
          placeholder={
            isOffer
              ? "Was möchten Sie verpacken? Masse und Gewicht der Packstücke, Mengen pro Tag, Platzverhältnisse …"
              : "Beschreiben Sie kurz Maschine, Problem oder Anliegen …"
          }
          className={inputClass}
        />
      </div>

      {status === "error" && (
        <p role="alert" className="rounded-md bg-red-50 px-4 py-3 text-[14px] font-medium text-red-800">
          Das Senden hat nicht geklappt. Bitte versuchen Sie es erneut, schreiben Sie an{" "}
          {site.email} oder rufen Sie an: {site.contacts[0].phone}.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="pressable w-full rounded-md bg-brand px-6 py-4 text-[16px] font-semibold text-on-brand transition-colors duration-200 hover:bg-brand-deep disabled:opacity-60 sm:w-auto"
      >
        {status === "sending" ? "Wird gesendet …" : "Anfrage senden"}
      </button>
      <p className="text-[13px] leading-relaxed text-ink-soft">
        Ihre Angaben verwenden wir nur, um Ihre Anfrage zu bearbeiten. Details in der{" "}
        <Link href="/datenschutz/" className="font-medium text-brand underline-offset-4 hover:underline">
          Datenschutzerklärung
        </Link>
        .
      </p>
    </form>
  );
}

export function ContactForm() {
  return (
    <Suspense fallback={null}>
      <ContactFormInner />
    </Suspense>
  );
}
