import Link from "next/link";
import { Activity, ChartSpline, ExternalLink, Heater, Snowflake, LockKeyhole, Radar, Boxes, Droplets, Wind, Zap } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { MobileMenu } from "./MobileMenu";

const sectionLinks = [
  ["Lösungen", "/#loesungen"],
  ["Projekte", "/#projekte"],
  ["Technologien", "/#technologien"],
  ["Roadmap", "/#roadmap"],
] as const;

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#061019]/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-[1960px] items-center justify-between px-6 lg:px-10">
        <Link href="/" aria-label="LuMa Labs Startseite">
          <Logo gradientId="lumaSignetNav" />
        </Link>

        <div className="ml-6 hidden items-center gap-2 whitespace-nowrap text-[12.5px] uppercase tracking-[0.05em] text-slate-300 min-[1960px]:flex">
          {sectionLinks.map(([label, href]) => (
            <Link key={href} href={href} className="transition hover:text-[#00D7E6]">
              {label}
            </Link>
          ))}

          <a
            href="https://bog-fusion.vercel.app"
            className="inline-flex items-center gap-1.5 rounded-md border border-[#00D7E6]/30 bg-[#00D7E6]/[0.035] px-2.5 py-2 font-semibold text-cyan-100/80 transition hover:-translate-y-0.5 hover:border-[#00D7E6]/60 hover:bg-[#00D7E6]/[0.09] hover:text-white"
          >
            <Boxes className="h-4 w-4" />
            FUSION
          </a>

          <Link
            href="/radar"
            className="inline-flex items-center gap-1.5 rounded-md border border-[#00D7E6]/30 bg-[#00D7E6]/[0.035] px-2.5 py-2 font-semibold text-cyan-100/80 transition hover:-translate-y-0.5 hover:border-[#00D7E6]/60 hover:bg-[#00D7E6]/[0.09] hover:text-white"
          >
            <Radar className="h-4 w-4" />
            RADAR
          </Link>

          <Link
            href="/energy"
            className="inline-flex items-center gap-1.5 rounded-md border border-[#00D7E6]/30 bg-[#00D7E6]/[0.035] px-2.5 py-2 font-semibold text-cyan-100/80 transition hover:-translate-y-0.5 hover:border-[#00D7E6]/60 hover:bg-[#00D7E6]/[0.09] hover:text-white"
          >
            <Zap className="h-4 w-4" />
            ENERGY
          </Link>

          <Link
            href="/kanalnetz"
            className="inline-flex items-center gap-1.5 rounded-md border border-[#00D7E6]/30 bg-[#00D7E6]/[0.035] px-2.5 py-2 font-semibold text-cyan-100/80 transition hover:-translate-y-0.5 hover:border-[#00D7E6]/60 hover:bg-[#00D7E6]/[0.09] hover:text-white"
          >
            <Wind className="h-4 w-4" />
            KANALNETZ
          </Link>

          <Link
            href="/sanitaer"
            className="inline-flex items-center gap-1.5 rounded-md border border-[#00D7E6]/30 bg-[#00D7E6]/[0.035] px-2.5 py-2 font-semibold text-cyan-100/80 transition hover:-translate-y-0.5 hover:border-[#00D7E6]/60 hover:bg-[#00D7E6]/[0.09] hover:text-white"
          >
            <Droplets className="h-4 w-4" />
            SANITÄR
          </Link>

          <Link
            href="/fbh"
            className="inline-flex items-center gap-1.5 rounded-md border border-[#00D7E6]/30 bg-[#00D7E6]/[0.035] px-2.5 py-2 font-semibold text-cyan-100/80 transition hover:-translate-y-0.5 hover:border-[#00D7E6]/60 hover:bg-[#00D7E6]/[0.09] hover:text-white"
          >
            <Heater className="h-4 w-4" />
            FBH
          </Link>

          <Link
            href="/kuehllast"
            className="inline-flex items-center gap-1.5 rounded-md border border-[#00D7E6]/30 bg-[#00D7E6]/[0.035] px-2.5 py-2 font-semibold text-cyan-100/80 transition hover:-translate-y-0.5 hover:border-[#00D7E6]/60 hover:bg-[#00D7E6]/[0.09] hover:text-white"
          >
            <Snowflake className="h-4 w-4" />
            KÜHLLAST
          </Link>

          <Link
            href="/hx"
            className="inline-flex items-center gap-1.5 rounded-md border border-[#00D7E6]/30 bg-[#00D7E6]/[0.035] px-2.5 py-2 font-semibold text-cyan-100/80 transition hover:-translate-y-0.5 hover:border-[#00D7E6]/60 hover:bg-[#00D7E6]/[0.09] hover:text-white"
          >
            <ChartSpline className="h-4 w-4" />
            H-X
          </Link>

          <Link
            href="/co2"
            className="inline-flex items-center gap-1.5 rounded-md border border-[#00D7E6]/30 bg-[#00D7E6]/[0.035] px-2.5 py-2 font-semibold text-cyan-100/80 transition hover:-translate-y-0.5 hover:border-[#00D7E6]/60 hover:bg-[#00D7E6]/[0.09] hover:text-white"
          >
            <Activity className="h-4 w-4" />
            CO₂
          </Link>

          <Link
            href="/control-center"
            className="inline-flex items-center gap-1.5 rounded-md border border-[#00D7E6]/45 bg-[#00D7E6]/[0.06] px-3 py-2 font-semibold text-[#55ECE9] shadow-[0_0_24px_rgba(0,215,230,0.06)] transition hover:-translate-y-0.5 hover:border-[#00D7E6]/75 hover:bg-[#00D7E6]/[0.12] hover:text-white hover:shadow-[0_10px_30px_rgba(0,215,230,0.12)]"
          >
            <LockKeyhole className="h-4 w-4" />
            Control Center
          </Link>

          <Link href="/portal" className="transition hover:text-[#00D7E6]">
            Intern
          </Link>

          <a
            href="https://github.com/NexiCH86"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-[#00AFC2]/55 bg-gradient-to-r from-[#008A99] to-[#00AFC2] px-3 py-2 font-semibold text-white shadow-[0_10px_30px_rgba(0,175,194,0.14)] transition hover:-translate-y-0.5 hover:from-[#0096A6] hover:to-[#00C2D6] hover:shadow-[0_14px_34px_rgba(0,215,230,0.18)]"
          >
            GitHub
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>

        <MobileMenu />
      </nav>
    </header>
  );
}
