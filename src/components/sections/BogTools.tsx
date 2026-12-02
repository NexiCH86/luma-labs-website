import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { bogTools } from "@/content/bog-tools";
import { bogIcons } from "@/components/bog/BogToolCard";

/* Startseite: kompakter BOG-Abschnitt, führt zur Übersicht unter /bog. */
export function BogTools() {
  return (
    <section id="bog" className="scroll-mt-24 border-t border-white/10 bg-[#061019] py-28">
      <div className="mx-auto max-w-[1480px] px-6 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-xs font-medium uppercase tracking-[0.26em] text-[#BCA95B]">
              Bogenschütz · Abicht Gruppe
            </p>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
              BOG Tools für die Gebäudetechnik.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
              {bogTools.length} Werkzeuge für Lüftung, Heizung, Kälte, Sanitär, Energie und BIM-Koordination – direkt im Browser.
            </p>
          </div>
          <Link
            href="/bog"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-md bg-[#007FA3] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(0,145,186,0.18)] transition hover:-translate-y-0.5 hover:bg-[#0091BA] lg:self-auto"
          >
            Alle BOG Tools
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {bogTools.map((tool) => {
            const Icon = bogIcons[tool.icon];
            return (
              <Link
                key={tool.slug}
                href={`/bog#${tool.slug}`}
                className="group rounded-xl border border-white/10 bg-[#0A1924] p-5 transition hover:-translate-y-0.5 hover:border-[#0091BA]/50"
              >
                <div className="flex items-center justify-between">
                  <Icon className="h-5 w-5 text-[#4FC3E8]" />
                  <span className="text-[11px] text-[#D9C88A]">{tool.version}</span>
                </div>
                <h3 className="mt-4 font-medium text-white">{tool.name}</h3>
                <p className="mt-1 text-sm text-slate-400">{tool.kurz}</p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
