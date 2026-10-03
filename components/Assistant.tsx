"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { site } from "@/lib/site";
import { categories, type CategoryId } from "@/lib/cyklop";
import { PhoneIcon, WhatsAppIcon, MailIcon, PlusIcon } from "@/components/Icons";

type Action = { label: string; href: string; external?: boolean; kind: "primary" | "ghost" };
type Msg = {
  from: "bot" | "user";
  text: string;
  chips?: string[];
  actions?: Action[];
};

type Flow = "idle" | "stillstand-maschine" | "neumaschine";

const START_CHIPS = [
  "Neue Verpackungsmaschine",
  "Maschine steht / Störung",
  "Ersatzteil gesucht",
  "Wartung / Revision",
  "Occasion kaufen oder verkaufen",
];

const MACHINE_CHIPS = [
  "Umreifungsmaschine",
  "Palettenwickler",
  "Kartonverschliesser",
  "Produktionsanlage",
  "Andere Maschine",
];

const JOB_CHIPS = categories.map((c) => c.verb);

function wa(text: string) {
  return `${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

const phoneActions = (): Action[] =>
  site.contacts.map((c, i) => ({ label: `${c.short} ${c.phone}`, href: c.href, kind: i === 0 ? "primary" : "ghost" }));

const contactActions = (anliegen: string, betreff: string, waText: string): Action[] => [
  ...phoneActions(),
  { label: "Per WhatsApp senden", href: wa(waText), external: true, kind: "ghost" },
  {
    label: "Anfrage-Formular",
    href: `/kontakt/?anliegen=${anliegen}&betreff=${encodeURIComponent(betreff)}`,
    kind: "ghost",
  },
];

function classify(text: string): string {
  const t = text.toLowerCase();
  const hit = (words: string[]) => words.some((w) => t.includes(w));
  if (hit(["steht", "stillstand", "defekt", "störung", "stoerung", "kaputt", "ausfall", "notfall", "läuft nicht", "laeuft nicht", "fehler", "blockiert"])) return "stillstand";
  if (hit(["ersatzteil", "motor", "pumpe", "frequenzumrichter", "messer", "lager", "riemen", "sensor", "steuerung"])) return "ersatzteil";
  if (hit(["wartung", "revision", "unterhalt", "intervall", "kontrolle"])) return "wartung";
  if (hit(["occasion", "gebraucht", "verkaufen", "abgeben", "loswerden", "ausmustern"])) return "occasion";
  if (hit(["umreif", "band"])) return "job:umreifen";
  if (hit(["wickel", "stretch", "palette", "folie"])) return "job:wickeln";
  if (hit(["karton", "verschliess", "aufricht"])) return "job:verschliessen";
  if (hit(["klebeband", "kleben", "abroller", "spender", "nassklebe"])) return "job:kleben";
  if (hit(["neu", "kaufen", "cyklop", "maschine", "offerte", "angebot", "preis", "verpack"])) return "neumaschine";
  return "unbekannt";
}

function jobReply(id: CategoryId): Msg[] {
  const cat = categories.find((c) => c.id === id)!;
  return [
    {
      from: "bot",
      text:
        `${cat.title}: ${cat.lead}\n\n` +
        "Für eine passende Offerte helfen uns diese Angaben: Masse und Gewicht der Packstücke, Mengen pro Tag und der verfügbare Platz. Sie erhalten innert 24 Stunden eine Rückmeldung, der Preis richtet sich nach Ausführung und Optionen.",
      actions: [
        { label: `${cat.verb}: Maschinen ansehen`, href: `/verpackungsmaschinen/#${cat.id}`, kind: "primary" },
        {
          label: "Offerte anfordern",
          href: `/kontakt/?anliegen=offerte&betreff=${encodeURIComponent(`Cyklop ${cat.title}`)}`,
          kind: "ghost",
        },
        ...phoneActions().map((a) => ({ ...a, kind: "ghost" as const })),
      ],
    },
  ];
}

function botReply(intent: string, detail?: string): Msg[] {
  if (intent.startsWith("job:")) return jobReply(intent.slice(4) as CategoryId);
  switch (intent) {
    case "neumaschine":
      return [
        {
          from: "bot",
          text: "Gerne. Als Cyklop-Vertriebspartner beraten, liefern und warten wir neue Verpackungsmaschinen in der ganzen Schweiz. Welche Aufgabe möchten Sie lösen?",
          chips: JOB_CHIPS,
        },
      ];
    case "stillstand":
      return [
        {
          from: "bot",
          text: "Verstanden, ein Stillstand hat bei uns Priorität. Um welche Art Maschine geht es?",
          chips: MACHINE_CHIPS,
        },
      ];
    case "stillstand-advice": {
      const m = detail && detail !== "Andere Maschine" ? detail : "Maschine";
      return [
        {
          from: "bot",
          text:
            `Beste Vorgehensweise bei einem Stillstand der ${m}:\n\n` +
            "1. Maschine ausschalten und sichern.\n" +
            "2. Fehlerbild festhalten: Was ist passiert, welche Anzeige, welches Geräusch? Ein Foto oder kurzes Video hilft enorm.\n" +
            "3. Direkt anrufen. Sie sprechen sofort mit dem Techniker und erhalten eine ehrliche Ersteinschätzung, ob sich die Reparatur lohnt und wie schnell wir vor Ort sind.",
          actions: contactActions("service", `Störung ${m}`, `Störung an ${m}: `),
        },
      ];
    }
    case "ersatzteil":
      return [
        {
          from: "bot",
          text:
            "Am schnellsten geht es so: Fotografieren Sie das Typenschild der Maschine und, falls möglich, das defekte Teil. Senden Sie uns beides per WhatsApp. Wir identifizieren das Teil und melden uns mit Verfügbarkeit und Preis, vieles haben wir ab Lager.",
          actions: contactActions("ersatzteile", "Ersatzteile", "Ersatzteil-Anfrage, Typenschild im Anhang: "),
        },
      ];
    case "wartung":
      return [
        {
          from: "bot",
          text:
            "Gute Entscheidung: Regelmässige Wartung ist die günstigste Versicherung gegen Ausfälle. Wir erstellen Wartungspläne mit fixen Intervallen für Ihren Maschinenpark, für Cyklop-Maschinen wie für andere Fabrikate. Nennen Sie uns kurz Ihre Maschinen (Hersteller und Typ).",
          actions: contactActions("wartung", "Revision / Wartung", "Wartungsanfrage für folgende Maschinen: "),
        },
      ];
    case "occasion":
      return [
        {
          from: "bot",
          text:
            "Einzelne geprüfte Gebrauchtmaschinen und Komponenten führen wir im Occasionen-Register. Wollen Sie eine Maschine verkaufen, senden Sie uns Hersteller, Typ, Baujahr und zwei, drei Fotos per WhatsApp, Sie erhalten eine faire Einschätzung.",
          actions: [
            { label: "Occasionen-Register", href: "/occasionen/", kind: "primary" },
            { label: "Maschine per WhatsApp anbieten", href: wa("Maschine zu verkaufen: "), external: true, kind: "ghost" },
          ],
        },
      ];
    default:
      return [
        {
          from: "bot",
          text:
            "Das klärt sich am schnellsten im direkten Gespräch. Rufen Sie an oder schreiben Sie per WhatsApp, Sie erhalten innert 24 Stunden eine Rückmeldung. Oder wählen Sie eines der Themen:",
          chips: START_CHIPS,
          actions: [...phoneActions(), { label: "WhatsApp", href: wa(""), external: true, kind: "ghost" }],
        },
      ];
  }
}

const chipToIntent: Record<string, string> = {
  "Neue Verpackungsmaschine": "neumaschine",
  "Maschine steht / Störung": "stillstand",
  "Ersatzteil gesucht": "ersatzteil",
  "Wartung / Revision": "wartung",
  "Occasion kaufen oder verkaufen": "occasion",
  ...Object.fromEntries(categories.map((c) => [c.verb, `job:${c.id}`])),
};

export function Assistant() {
  const [open, setOpen] = useState(false);
  const [flow, setFlow] = useState<Flow>("idle");
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Msg[]>([
    {
      from: "bot",
      text: "Grüezi! Beschreiben Sie kurz Ihr Anliegen, oder wählen Sie ein Thema. Ich sage Ihnen, wie Sie am schnellsten zur Lösung kommen.",
      chips: START_CHIPS,
    },
  ]);
  const listRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  // Der Knopf erscheint erst nach dem ersten Scrollen, damit er im Hero
  // keine Aktion (Typenschild, "Zur Maschine") verdeckt
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 240);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: reduceMotion ? "auto" : "smooth" });
  }, [messages, open, reduceMotion]);

  function push(...msgs: Msg[]) {
    setMessages((prev) => [...prev, ...msgs]);
  }

  function handleChip(chip: string) {
    push({ from: "user", text: chip });
    if (flow === "stillstand-maschine" && MACHINE_CHIPS.includes(chip)) {
      setFlow("idle");
      push(...botReply("stillstand-advice", chip));
      return;
    }
    const intent = chipToIntent[chip] ?? "unbekannt";
    setFlow(intent === "stillstand" ? "stillstand-maschine" : intent === "neumaschine" ? "neumaschine" : "idle");
    push(...botReply(intent));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    setInput("");
    push({ from: "user", text });
    if (flow === "stillstand-maschine") {
      setFlow("idle");
      push(...botReply("stillstand-advice", text));
      return;
    }
    let intent = classify(text);
    if (flow === "neumaschine" && !intent.startsWith("job:") && intent !== "stillstand") intent = "neumaschine";
    setFlow(intent === "stillstand" ? "stillstand-maschine" : intent === "neumaschine" ? "neumaschine" : "idle");
    push(...botReply(intent));
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Assistent schliessen" : "Fragen? Assistent öffnen"}
        className={`fixed bottom-20 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-brand text-on-brand shadow-[0_8px_24px_-8px_rgba(15,30,50,0.5)] transition-[opacity,translate,scale,background-color] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-brand-deep active:scale-[0.97] focus-visible:pointer-events-auto focus-visible:translate-y-0 focus-visible:opacity-100 lg:bottom-6 lg:right-6 ${
          scrolled || open ? "" : "pointer-events-none translate-y-3 opacity-0"
        }`}
      >
        {open ? (
          <PlusIcon size={24} className="rotate-45" />
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
          </svg>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: reduceMotion ? 0 : 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
            className="fixed bottom-36 right-4 z-50 flex max-h-[min(560px,calc(100dvh-9rem))] w-[380px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-lg border border-line bg-white shadow-[0_24px_64px_-24px_rgba(15,30,50,0.45)] lg:bottom-24 lg:right-6"
            role="dialog"
            aria-label="Service-Assistent"
          >
            <div className="bg-brand-deep px-5 py-4 text-on-brand">
              <p className="text-[15px] font-bold">Service-Assistent</p>
              <p className="mt-0.5 text-[12px] text-on-brand/65">
                Beschreiben Sie Ihr Problem, wir zeigen den schnellsten Weg zur Lösung.
              </p>
            </div>

            <div ref={listRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-4" aria-live="polite">
              {messages.map((m, i) => (
                <div key={i}>
                  <div
                    className={
                      m.from === "bot"
                        ? "max-w-[85%] whitespace-pre-line rounded-lg rounded-tl-sm bg-surface px-4 py-3 text-[14px] leading-relaxed"
                        : "ml-auto w-fit max-w-[85%] whitespace-pre-line rounded-lg rounded-tr-sm bg-brand px-4 py-3 text-[14px] leading-relaxed text-on-brand"
                    }
                  >
                    {m.text}
                  </div>
                  {m.chips && (
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {m.chips.map((chip) => (
                        <button
                          key={chip}
                          type="button"
                          onClick={() => handleChip(chip)}
                          className="pressable rounded-full border border-line bg-white px-3.5 py-1.5 text-[13px] font-semibold transition-colors duration-200 hover:border-brand hover:text-brand"
                        >
                          {chip}
                        </button>
                      ))}
                    </div>
                  )}
                  {m.actions && (
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {m.actions.map((a) => {
                        const cls =
                          a.kind === "primary"
                            ? "pressable tabular-nums inline-flex items-center gap-2 rounded-md bg-brand px-4 py-2.5 text-[13px] font-bold text-on-brand transition-colors duration-200 hover:bg-brand-deep"
                            : "pressable tabular-nums inline-flex items-center gap-2 rounded-md border border-line bg-white px-4 py-2.5 text-[13px] font-semibold transition-colors duration-200 hover:border-brand hover:text-brand";
                        const content = (
                          <>
                            {a.href.startsWith("tel:") && <PhoneIcon size={14} />}
                            {a.external && <WhatsAppIcon size={14} />}
                            {a.href.startsWith("/kontakt") && <MailIcon size={14} />}
                            {a.label}
                          </>
                        );
                        return a.href.startsWith("/") ? (
                          <Link key={a.label} href={a.href} onClick={() => setOpen(false)} className={cls}>
                            {content}
                          </Link>
                        ) : (
                          <a
                            key={a.label}
                            href={a.href}
                            {...(a.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                            className={cls}
                          >
                            {content}
                          </a>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-line p-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Problem kurz beschreiben …"
                aria-label="Nachricht an den Assistenten"
                className="min-w-0 flex-1 rounded-md border border-line px-3.5 py-2.5 text-[14px] transition-colors duration-200 placeholder:text-ink-soft/60 focus:border-brand focus:outline-none"
              />
              <button
                type="submit"
                className="pressable rounded-md bg-brand px-4 py-2.5 text-[14px] font-bold text-on-brand transition-colors duration-200 hover:bg-brand-deep"
              >
                Senden
              </button>
            </form>
            <p className="border-t border-line bg-surface px-4 py-2 text-[12px] leading-snug text-ink-soft">
              Automatischer Assistent ohne KI. Verbindliche Auskünfte gibt es am Telefon:{" "}
              <a href={site.phoneHref} className="tabular-nums font-semibold text-brand">{site.phone}</a>
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
