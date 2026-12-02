import type { Metadata } from "next";
import { Activity, Clock, ExternalLink, Gauge, Printer, School, Wind } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";

export const metadata: Metadata = {
  title: "BOG CO₂-Verlauf | LuMa Labs",
  description:
    "CO₂-Verlauf eines Raums über den Tag: zeigt für Schulzimmer und Sitzungsräume, ob der Luftwechsel reicht, und welche Aussenluftmenge 1000 ppm hält.",
};

const APP = "/co2-verlauf/index.html";

const features = [
  [Activity, "Simulation über 24 Stunden", "CO₂-Bilanz des Raums in 5-Minuten-Schritten – Belegung, Lüftungsbetrieb und Infiltration werden berücksichtigt."],
  [School, "Vorlagen", "Schulzimmer, Sitzungszimmer und Grossraumbüro mit typischer Belegung; Zeiträume und Personen frei anpassbar."],
  [Gauge, "Richtwerte im Diagramm", "Farbbänder und Linien für 1000 ppm (Ziel), 1400 ppm (Richtwert) und 2000 ppm, Spitze markiert."],
  [Wind, "Nötige Aussenluftmenge", "Vergleichskurve mit der Luftmenge, die 1000 ppm bei Vollbelegung hält – direkt neben der geplanten Anlage."],
  [Clock, "Kennwerte", "Spitze, Mittel bei Belegung, Zeit über 1000 und 1400 ppm, Luftwechsel, Aussenluft pro Person und Raumluftklasse IDA/RAL."],
  [Printer, "Für die Bauherrschaft", "Mit Projekt und Raum beschriften und als PDF drucken – die Kurve zeigt auf einen Blick, ob der Luftwechsel reicht."],
] as const;

export default function Co2Page() {
  return (
    <PageShell>
      <section className="border-b border-white/10 bg-[#08151f]">
        <div className="mx-auto flex max-w-[1480px] flex-col gap-6 px-6 py-10 lg:flex-row lg:items-end lg:justify-between lg:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-medium uppercase tracking-[0.26em] text-[#00D7D5]">
              BOG CO₂-Verlauf · Beta V0.1
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
              Reicht der Luftwechsel? Die Kurve zeigt es.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
              Raum, Belegung und Lüftung eingeben – das Tool simuliert die CO₂-Konzentration über den
              ganzen Tag. Für Schulzimmer und Sitzungsräume ein klares Argument gegenüber der Bauherrschaft.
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
        <div className="mx-auto max-w-[1800px] overflow-hidden border-white/10 bg-[#f1f1f1] sm:rounded-xl sm:border">
          <iframe
            src={APP}
            title="BOG CO₂-Verlauf"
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
              Beta-Version zur Orientierung. Einzonen-Modell mit vollständiger Durchmischung; Fensterlüftung
              in Pausen ist nicht berücksichtigt. Richtwerte nach gängigen Empfehlungen für Schulzimmer,
              Raumluftklasse nach EN 13779 / SIA 382/1.
            </li>
            <li>
              Eingaben werden nur im eigenen Browser gespeichert (lokaler Speicher) – nichts wird auf
              lumalabs.ch abgelegt. Dasselbe Rechenmodell steckt in BOG H-X (ab V0.20).
            </li>
          </ul>
        </div>
      </section>
    </PageShell>
  );
}
