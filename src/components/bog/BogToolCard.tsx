import Link from "next/link";
import {
  Activity,
  ArrowUpRight,
  Boxes,
  ChartSpline,
  Check,
  Droplets,
  Globe,
  Heater,
  LockKeyhole,
  Play,
  Snowflake,
  Wind,
  Zap,
} from "lucide-react";
import type { BogTool } from "@/content/bog-tools";

/* Abicht-Gruppe-CI: Blau #0091BA, Gold #BCA95B – auf dunklem Grund leicht angepasst. */
export const bogIcons = {
  boxes: Boxes,
  zap: Zap,
  wind: Wind,
  chart: ChartSpline,
  activity: Activity,
  droplets: Droplets,
  heater: Heater,
  snowflake: Snowflake,
} as const;

export function BogToolCard({ tool }: { tool: BogTool }) {
  const Icon = bogIcons[tool.icon];
  const extern = tool.start.startsWith("http");

  return (
    <article
      id={tool.slug}
      className="flex scroll-mt-28 flex-col rounded-xl border border-white/10 bg-[#0A1924] p-6 transition hover:border-[#0091BA]/50 sm:p-7"
    >
      <div className="flex items-start gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#0091BA]/40 bg-[#0091BA]/10">
          <Icon className="h-6 w-6 text-[#4FC3E8]" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h3 className="text-xl font-semibold text-white">{tool.name}</h3>
            <span className="rounded-full border border-[#BCA95B]/40 px-2 py-0.5 text-[11px] font-medium text-[#D9C88A]">
              {tool.version}
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-400">{tool.kurz}</p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2 text-[11px] font-medium uppercase tracking-[0.12em]">
        <span className="rounded-md bg-white/[0.05] px-2 py-1 text-slate-300">{tool.fachbereich}</span>
        {tool.zugang === "offen" ? (
          <span className="inline-flex items-center gap-1 rounded-md bg-emerald-400/10 px-2 py-1 text-emerald-200/90">
            <Globe className="h-3 w-3" /> Ohne Login
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 rounded-md bg-[#BCA95B]/10 px-2 py-1 text-[#D9C88A]">
            <LockKeyhole className="h-3 w-3" /> Mit Login
          </span>
        )}
      </div>

      <p className="mt-5 text-[15px] leading-relaxed text-slate-300">{tool.wofuer}</p>

      <p className="mt-6 text-xs font-medium uppercase tracking-[0.18em] text-slate-500">Funktionsumfang</p>
      <ul className="mt-3 space-y-2">
        {tool.funktionen.map((f) => (
          <li key={f} className="flex gap-2.5 text-sm leading-snug text-slate-300">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#BCA95B]" />
            {f}
          </li>
        ))}
      </ul>

      <p className="mt-6 text-xs text-slate-500">
        Grundlage: <span className="text-slate-400">{tool.grundlage}</span>
        {tool.extra ? <span className="block pt-1 text-slate-400">{tool.extra}</span> : null}
      </p>

      <div className="mt-auto flex flex-wrap gap-3 pt-6">
        <a
          href={tool.start}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-md bg-[#007FA3] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(0,145,186,0.18)] transition hover:-translate-y-0.5 hover:bg-[#0091BA]"
        >
          <Play className="h-4 w-4 fill-current" />
          {extern ? "Starten (Login)" : "Starten"}
        </a>
        {tool.details ? (
          <Link
            href={tool.details}
            className="inline-flex items-center gap-1.5 rounded-md border border-white/15 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-[#BCA95B]/60 hover:text-white"
          >
            Mehr erfahren
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        ) : null}
      </div>
    </article>
  );
}
