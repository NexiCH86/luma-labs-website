import type { Metadata } from "next";
import { ExternalLink, Gauge, LayoutGrid, LineChart, Ruler, Thermometer, Waypoints } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";

export const metadata: Metadata = {
  title: "BOG FBH | LuMa Labs",
  description:
    "Kreisauslegung Fussbodenheizung nach EN 1264: aus Raumfläche und Heizlast Verlegeabstand, Anzahl Heizkreise, Kreislängen, Verteilergrösse und Vorlauftemperatur.",
};

const APP = "/fbh-rechner/index.html";

const features = [
  [Thermometer, "Vorlauf aus dem Auslegungsraum", "Der ungünstigste Raum bestimmt den Vorlauf bei 5 K Spreizung – Bäder auf Wunsch ausgenommen, Obergrenze z. B. 35 °C für die Wärmepumpe."],
  [Ruler, "Verlegeabstand je Raum", "Jeder Raum erhält den grössten Abstand, der die Heizlast deckt – mit Kennlinie nach EN 1264-2 für Belag, Estrich und Rohr."],
  [Waypoints, "Heizkreise und Längen", "Anzahl Kreise nach maximaler Kreislänge inkl. Anbindeleitung und nach Druckverlust je Kreis."],
  [LayoutGrid, "Verteiler", "Abgänge, Verteilergrösse, Durchfluss, Förderhöhe und Mischrücklauf je Verteiler."],
  [Gauge, "Hydraulischer Abgleich", "Einstellwert in l/min je Kreis für den Durchflussmesser und nötige Drosselung gegenüber dem ungünstigsten Kreis."],
  [LineChart, "Auslegungsdiagramm", "Wärmestromdichte über Übertemperatur je Verlegeabstand mit Grenzlinien und den Betriebspunkten aller Räume."],
] as const;

export default function FbhPage() {
  return (
    <PageShell>
      <section className="border-b border-white/10 bg-[#08151f]">
        <div className="mx-auto flex max-w-[1480px] flex-col gap-6 px-6 py-10 lg:flex-row lg:items-end lg:justify-between lg:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-medium uppercase tracking-[0.26em] text-[#00D7D5]">
              BOG FBH · Beta V0.2
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
              Fussbodenheizung auslegen – vom Raum bis zum Verteiler.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
              Raumfläche und Heizlast eingeben, das Tool liefert Verlegeabstand, Anzahl Heizkreise,
              Kreislängen, Verteilergrösse und Vorlauftemperatur – nach EN 1264.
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
            title="BOG FBH"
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
              Beta-Version für die Vorbemessung (Nasssystem Typ A). Kennlinie nach EN 1264-2 Anhang A,
              Auslegung nach EN 1264-3 vereinfacht – Herstellerdiagramme und Verlegepläne haben Vorrang.
            </li>
            <li>
              Projekte werden nur im eigenen Browser gespeichert (lokaler Speicher) oder als Datei
              heruntergeladen – nichts wird auf lumalabs.ch abgelegt.
            </li>
          </ul>
        </div>
      </section>
    </PageShell>
  );
}
