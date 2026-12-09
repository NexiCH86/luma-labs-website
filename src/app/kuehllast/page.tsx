import type { Metadata } from "next";
import { Clock, ExternalLink, Fan, LayoutGrid, Sun, Users, Wind } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";

export const metadata: Metadata = {
  title: "BOG Kühllast | LuMa Labs",
  description:
    "Kühllast-Schnellrechner angelehnt an SIA 382/2: Personen, Geräte, Beleuchtung und Sonne pro Raum ergeben die Kühllast – und ob Luft allein reicht oder Kühldecke bzw. Umluftkühler nötig sind.",
};

const APP = "/kuehllast-rechner/index.html";

const features = [
  [Users, "Innere Lasten je Raum", "Personen, Geräte und Beleuchtung mit Nutzungszeit – Vorlagen für Büro, Sitzung, Schule, Verkauf, Serverraum und mehr."],
  [Sun, "Sonne nach Fassade", "Klarhimmel-Einstrahlung für den Auslegungstag je Orientierung, mit g-Wert, Glasanteil und Sonnenschutz (aussen, zwischen, innen)."],
  [Clock, "Tagesverlauf und Spitze", "Stündliche Kühllast mit Speicherwirkung je Bauweise – die Spitzenstunde und ihre Anteile auf einen Blick."],
  [Wind, "Reicht die Luft?", "Kühlleistung der hygienischen Zuluft und nötiger Volumenstrom für reine Luftkühlung samt Luftwechsel."],
  [Fan, "Kühldecke oder Umluftkühler", "Rest über Kühldecke mit aktiver Fläche und Belegungsgrad – oder Umluftkühler, wenn die Decke nicht reicht."],
  [LayoutGrid, "Gebäude-Gleichzeitigkeit", "Summe aller Räume je Stunde gegenüber der Summe der Raumspitzen – für die Kälteerzeugung."],
] as const;

export default function KuehllastPage() {
  return (
    <PageShell>
      <section className="border-b border-white/10 bg-[#08151f]">
        <div className="mx-auto flex max-w-[1480px] flex-col gap-6 px-6 py-10 lg:flex-row lg:items-end lg:justify-between lg:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-medium uppercase tracking-[0.26em] text-[#00D7D5]">
              BOG Kühllast · Beta V0.2
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
              Kühllast pro Raum – und welches System sie abführt.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
              Personen, Geräte, Beleuchtung und Sonne je Raum eingeben – das Tool liefert die Kühllast
              angelehnt an SIA 382/2 und zeigt, ob Luft allein reicht oder Kühldecke bzw. Umluftkühler nötig sind.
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
            title="BOG Kühllast"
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
              Beta-Version für die Vorbemessung. Angelehnt an SIA 382/2, aber keine dynamische Simulation:
              Klarhimmel-Einstrahlung, vereinfachte Speicherwirkung, Aussenluftaufbereitung nicht enthalten.
              Klimadaten (SIA 2028) und Herstellerangaben haben Vorrang.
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
