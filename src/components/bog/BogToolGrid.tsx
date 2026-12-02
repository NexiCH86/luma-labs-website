"use client";

import { useState } from "react";
import { bogTools, type Fachbereich } from "@/content/bog-tools";
import { BogToolCard } from "./BogToolCard";

const filter: { label: string; bereiche: Fachbereich[] | null }[] = [
  { label: "Alle", bereiche: null },
  { label: "Lüftung", bereiche: ["Lüftung"] },
  { label: "Heizung & Kälte", bereiche: ["Heizung", "Kälte"] },
  { label: "Sanitär", bereiche: ["Sanitär"] },
  { label: "Energie", bereiche: ["Energie"] },
  { label: "Koordination", bereiche: ["Koordination"] },
];

export function BogToolGrid() {
  const [aktiv, setAktiv] = useState(0);
  const bereiche = filter[aktiv].bereiche;
  const tools = bereiche ? bogTools.filter((t) => bereiche.includes(t.fachbereich)) : bogTools;

  return (
    <>
      <div role="group" aria-label="Nach Fachbereich filtern" className="flex flex-wrap gap-2">
        {filter.map((f, i) => (
          <button
            key={f.label}
            type="button"
            onClick={() => setAktiv(i)}
            aria-pressed={aktiv === i}
            className={
              aktiv === i
                ? "rounded-full border border-[#0091BA] bg-[#0091BA]/20 px-4 py-2 text-sm font-medium text-white"
                : "rounded-full border border-white/15 px-4 py-2 text-sm text-slate-300 transition hover:border-[#0091BA]/60 hover:text-white"
            }
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {tools.map((tool) => (
          <BogToolCard key={tool.slug} tool={tool} />
        ))}
      </div>
    </>
  );
}
