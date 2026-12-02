import type { Metadata } from "next";
import { ArrowDown, FileDown, Laptop, MousePointerClick, ShieldCheck } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { BogToolGrid } from "@/components/bog/BogToolGrid";
import { bogTools } from "@/content/bog-tools";

export const metadata: Metadata = {
  title: "BOG Tools – Bogenschütz | LuMa Labs",
  description:
    "Die Rechen- und Planungswerkzeuge von Bogenschütz (Abicht Gruppe): Lüftung, Heizung, Kälte, Sanitär, Energie und BIM-Koordination – direkt im Browser.",
};

const offen = bogTools.filter((t) => t.zugang === "offen").length;

const fakten = [
  [String(bogTools.length), "Werkzeuge"],
  [String(offen), "ohne Login nutzbar"],
  ["0", "Installation nötig"],
] as const;

const schritte = [
  [MousePointerClick, "Starten", "Auf «Starten» klicken – das Werkzeug öffnet sich im Vollbild in einem neuen Tab. Kein Konto, keine Installation."],
  [Laptop, "Eingeben und rechnen", "Jede Eingabe wird sofort neu gerechnet. Vorlagen helfen beim Einstieg, Werte lassen sich frei anpassen."],
  [FileDown, "Speichern und drucken", "Projekte bleiben im eigenen Browser oder werden als Datei gespeichert. Ergebnisse gehen als PDF an die Bauherrschaft."],
  [ShieldCheck, "Fachlich prüfen", "Die Rechner sind Beta-Versionen für die Vorbemessung. Massgebend bleibt die geprüfte Berechnung im Projekt."],
] as const;

export default function BogPage() {
  return (
    <PageShell>
      <section className="relative overflow-hidden border-b border-white/10 bg-[#08151f]">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-[#0091BA]/10 blur-3xl" />
        <div className="relative mx-auto max-w-[1480px] px-6 py-16 lg:px-10 lg:py-20">
          <p className="text-xs font-medium uppercase tracking-[0.26em] text-[#BCA95B]">
            Bogenschütz · Abicht Gruppe
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl font-semibold tracking-[-0.04em] text-white sm:text-6xl">
            BOG Tools – rechnen, auslegen, koordinieren.
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-400 sm:text-lg">
            Die Werkzeuge von Bogenschütz für Lüftung, Heizung, Kälte, Sanitär, Energie und BIM-Koordination.
            Alle laufen direkt im Browser – auf dem PC im Büro, auf dem Laptop beim Kunden oder auf dem iPad auf der Baustelle.
          </p>

          <div className="mt-10 flex flex-wrap items-end gap-x-12 gap-y-6">
            {fakten.map(([zahl, text]) => (
              <div key={text}>
                <p className="text-4xl font-semibold tracking-[-0.03em] text-white">{zahl}</p>
                <p className="mt-1 text-sm text-slate-400">{text}</p>
              </div>
            ))}
            <a
              href="#werkzeuge"
              className="inline-flex items-center gap-2 rounded-md bg-[#007FA3] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(0,145,186,0.18)] transition hover:-translate-y-0.5 hover:bg-[#0091BA]"
            >
              Zu den Werkzeugen
              <ArrowDown className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1480px] px-6 py-16 lg:px-10">
        <p className="text-xs font-medium uppercase tracking-[0.26em] text-[#BCA95B]">So funktioniert es</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-white">In vier Schritten zum Ergebnis.</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {schritte.map(([Icon, titel, text], i) => (
            <article key={titel} className="rounded-xl border border-white/10 bg-[#0A1924] p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#BCA95B]/50 text-sm font-semibold text-[#D9C88A]">
                  {i + 1}
                </span>
                <Icon className="h-5 w-5 text-[#4FC3E8]" />
              </div>
              <h3 className="mt-4 text-lg font-medium text-white">{titel}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="werkzeuge" className="scroll-mt-24 border-t border-white/10 bg-[#08151f]">
        <div className="mx-auto max-w-[1480px] px-6 py-16 lg:px-10">
          <p className="text-xs font-medium uppercase tracking-[0.26em] text-[#BCA95B]">Werkzeuge</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-white">Alle BOG Tools auf einen Blick.</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-400">
            «Starten» öffnet das Werkzeug direkt, «Mehr erfahren» zeigt es eingebettet mit allen Funktionen und Hinweisen.
          </p>
          <div className="mt-8">
            <BogToolGrid />
          </div>

          <div className="mt-12 rounded-xl border border-[#BCA95B]/25 bg-[#BCA95B]/[0.04] p-6 text-sm leading-relaxed text-slate-400">
            <p className="font-medium text-[#E6D9A8]">Hinweise</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>
                Die Rechner sind Beta-Versionen zur Vorbemessung und Orientierung. Sie ersetzen keine geprüfte Auslegung;
                Normen, Herstellerangaben und projektspezifische Vorgaben haben Vorrang.
              </li>
              <li>
                Rechner ohne Login speichern nichts auf lumalabs.ch: Projekte bleiben im eigenen Browser oder werden als Datei heruntergeladen.
              </li>
              <li>BOG Fusion enthält Projektdaten und ist nur mit Benutzerkonto erreichbar.</li>
            </ul>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
