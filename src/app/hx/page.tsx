import type { Metadata } from "next";
import { Activity, ChartSpline, ExternalLink, FileDown, Save, Target, Thermometer } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";

export const metadata: Metadata = {
  title: "BOG H-X | LuMa Labs",
  description:
    "h-x-Diagramm für Lüftung und Klima im Browser: Zustandspunkte, Prozesse wie Heizen, Kühlen und Befeuchten, Ziel-Assistent und Berichte als PDF, Excel, Word oder DXF.",
};

const APP = "/hx-diagramm/index.html";

const features = [
  [ChartSpline, "h-x-Diagramm nach Mollier", "Feuchte Luft für Druck bzw. Höhe des Projekts, mit Linien für Enthalpie, relative Feuchte, Dichte und spezifisches Volumen."],
  [Thermometer, "Prozesse", "Heizen, Kühlen mit Entfeuchtung, Befeuchten, Mischen und Wärmerückgewinnung – mit Leistungen direkt im Diagramm."],
  [Target, "Ziel-Assistent", "Vom Aussen- zum Zuluftzustand: der Assistent schlägt die Prozesskette vor, Aktionen gehen direkt am Punkt."],
  [Activity, "CO₂-Verlauf und Varianten", "CO₂-Tageskurve des Raums und Varianten nebeneinander, z. B. Sommer und Winter."],
  [FileDown, "Berichte und Export", "PDF-Bericht, Excel, Word, HTML, PNG, SVG und DXF für CAD – im Browser als Download."],
  [Save, "Projekte", "Projekte als .boghx-Datei speichern und wieder öffnen, auch in der BOG-H-X-App auf iPad und Windows."],
] as const;

export default function HxPage() {
  return (
    <PageShell>
      <section className="border-b border-white/10 bg-[#08151f]">
        <div className="mx-auto flex max-w-[1480px] flex-col gap-6 px-6 py-10 lg:flex-row lg:items-end lg:justify-between lg:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-medium uppercase tracking-[0.26em] text-[#00D7D5]">
              BOG H-X · Web V0.20
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
              Das h-x-Diagramm, jetzt im Browser.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
              Dieselbe App wie auf iPad und Windows: Zustände setzen, Prozesse verketten, Leistungen
              ablesen und den Bericht exportieren – ohne Installation.
            </p>
          </div>
          <a
            href={APP}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-md border border-[#00AFC2]/55 bg-gradient-to-r from-[#008A99] to-[#00AFC2] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(0,175,194,0.14)] transition hover:-translate-y-0.5 lg:self-auto"
          >
            Im Vollbild öffnen
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </section>

      <section className="bg-[#061019] px-0 py-0 sm:px-4 sm:py-4 lg:px-6">
        <div className="mx-auto max-w-[1800px] overflow-hidden border-white/10 bg-[#0A0F12] sm:rounded-xl sm:border">
          <iframe
            src={APP}
            title="BOG H-X"
            className="block h-[calc(100vh-5rem)] min-h-[720px] w-full"
          />
        </div>
      </section>

      <section className="mx-auto max-w-[1480px] px-6 py-16 lg:px-10">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(([Icon, titel, text]) => (
            <article key={titel} className="rounded-xl border border-white/10 bg-[#0A1924] p-6">
              <Icon className="h-5 w-5 text-[#00D7D5]" />
              <h2 className="mt-4 text-lg font-medium text-white">{titel}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{text}</p>
            </article>
          ))}
        </div>

        <div className="mt-10 rounded-xl border border-amber-300/20 bg-amber-300/[0.04] p-6 text-sm leading-relaxed text-slate-400">
          <p className="font-medium text-amber-100/90">Hinweise</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>
              Ausgelegt für Tablet und Computer. Beim ersten Aufruf lädt die App einige Megabyte, danach
              startet sie aus dem Browser-Speicher.
            </li>
            <li>
              Projekte und Einstellungen bleiben im eigenen Browser (lokaler Speicher) – nichts wird auf
              lumalabs.ch abgelegt. Alle Dateien kommen von lumalabs.ch selbst, ohne externe Dienste.
            </li>
          </ul>
        </div>
      </section>
    </PageShell>
  );
}
