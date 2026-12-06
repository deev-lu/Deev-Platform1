import { ArrowUpRight } from "lucide-react";
import L from "./L";
import { useT, useLocale } from "../../lib/useT";
import { sectorOf, type Project } from "../../lib/projects";
import feltesPhone from "../../assets/work/feltes-phone.webp";

/**
 * Die Buehne rechts im Hero (seit dem 06.12.2026, der Inhaber: "real design
 * elements that show off what DEEV stands for"). Ein echtes Kundenprojekt,
 * so gezeigt, wie wir daran arbeiten: die Desktop-Ansicht im Browserrahmen,
 * markiert wie in einem Designwerkzeug (Auswahlrahmen, Anfasser, Breite),
 * davor dieselbe Website auf dem Telefon, zwei Fakten aus der Fallstudie als
 * Etiketten und die Zeiger der beiden Gruender, die gerade daran arbeiten.
 *
 * Alles daran ist echt: beide Aufnahmen sind die Live-Website von Bureau
 * Immobilier Feltes (1440 und 390 Pixel breit aufgenommen), die Etiketten
 * wiederholen, was die Fallstudie belegt. Die Zeiger stehen fuer die
 * Menschen, die bei DEEV entwerfen und bauen; sie bewegen sich nur ab 768px
 * und halten mit "Bewegung anhalten", Klar Access und reduzierter Bewegung.
 *
 * Die ganze Buehne ist ein Link zur Fallstudie.
 */
export default function HeroStage({ project }: { project: Project }) {
  const t = useT();
  const locale = useLocale();
  const h = t.web.hero;

  return (
    <figure className="m-fade-up m-0 min-w-0" style={{ animationDelay: "0.35s" }}>
      <L to={`/work/${project.slug}`} className="group block">
        <div className="hero-stage relative pr-[10%] pb-[9%] pt-3 pl-1">
          {/* Desktop, als Auswahl markiert */}
          <div className="relative">
            <div
              data-tilt
              className="card-glow relative overflow-hidden border border-[var(--line-strong)] bg-[var(--surface-1)] shadow-[0_50px_100px_-45px_rgba(11,21,48,0.45)] dark:shadow-[0_40px_90px_-40px_rgba(0,0,0,0.6)] transition-transform duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5"
              style={{ borderRadius: "var(--radius-2)" }}
            >
              <div className="flex items-center gap-1.5 h-9 px-3.5 border-b border-[var(--line)]" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                <span className="mx-auto px-3 h-5 inline-flex items-center rounded-full bg-[var(--surface-2)] eyebrow-mono text-[var(--text-low)]" style={{ fontSize: "0.6875rem", letterSpacing: "0.06em" }}>
                  {domainOf(project.link)}
                </span>
              </div>
              <img
                src={project.image}
                alt={`${project.title}, ${sectorOf(project, locale)}`}
                width={1440}
                height={840}
                loading="eager"
                decoding="async"
                className="block w-full h-auto"
              />
            </div>
            {/* Auswahlrahmen mit Anfassern und Breitenangabe */}
            <span className="stage-select pointer-events-none absolute -inset-[7px] hidden sm:block" aria-hidden="true">
              <i className="tl" /><i className="tr" /><i className="bl" /><i className="br" />
              <b className="stage-tag">{h.stage.desktop} · 1440</b>
            </span>
          </div>

          {/* Dieselbe Website auf dem Telefon */}
          <div className="stage-phone absolute right-0 bottom-0 w-[23%]" aria-hidden="true">
            <div className="rounded-[clamp(14px,2.2vw,26px)] p-[5%] bg-[#0b1530] shadow-[0_30px_60px_-20px_rgba(11,21,48,0.55)] ring-1 ring-white/10">
              <img
                src={feltesPhone}
                alt=""
                width={390}
                height={844}
                loading="eager"
                decoding="async"
                className="block w-full h-auto rounded-[clamp(10px,1.6vw,20px)]"
              />
            </div>
            <b className="stage-tag stage-tag--below hidden sm:inline-flex">{h.stage.mobile} · 390</b>
          </div>

          {/* Zwei Fakten aus der Fallstudie */}
          <span className="stage-chip absolute left-[-4%] bottom-[22%] hidden sm:inline-flex">
            <span className="stage-live" aria-hidden="true" />
            {h.stage.live}
          </span>
          <span className="stage-chip absolute right-0 top-[7%] hidden md:inline-flex">
            <Globe />
            {h.stage.lang}
          </span>

          {/* Die Zeiger von Fabio und Sven */}
          <span className="stage-cursor stage-cursor--a absolute left-[58%] top-[34%] hidden md:block" aria-hidden="true">
            <Cursor color="#2563f6" />
            <b style={{ background: "#2563f6" }}>Fabio</b>
          </span>
          <span className="stage-cursor stage-cursor--b absolute left-[70%] top-[74%] hidden md:block" aria-hidden="true">
            <Cursor color="#0b1530" />
            <b style={{ background: "#0b1530" }}>Sven</b>
          </span>
        </div>

        {/* Wie die Projektkarten: Name, eine ruhige Zeile, der Weg zur
            Fallstudie. */}
        <figcaption className="mt-5 flex items-start justify-between gap-4 pr-[10%]">
          <span className="min-w-0">
            <span className="block text-[var(--text-hi)] font-medium" style={{ fontSize: "1.0625rem", lineHeight: 1.35 }}>
              {project.title}
            </span>
            <span className="block mt-1 text-[var(--text-mid)]" style={{ fontSize: "var(--t-small)" }}>
              {h.previewLabel} · {sectorOf(project, locale)}
            </span>
          </span>
          <span className="shrink-0 inline-flex items-center gap-1.5 mt-0.5 text-[var(--signal-text)] font-medium" style={{ fontSize: "var(--t-small)" }}>
            <span className="hidden sm:inline">{h.previewCta}</span>
            <span className="w-9 h-9 sm:w-auto sm:h-auto rounded-full sm:rounded-none border sm:border-0 border-[var(--line)] inline-flex items-center justify-center">
              <ArrowUpRight className="w-4 h-4 transition-transform duration-[var(--dur-1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.5} />
            </span>
          </span>
        </figcaption>
      </L>
    </figure>
  );
}

function Globe() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--signal-text)" strokeWidth="1.75" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" />
      <path d="M2.5 12h19M12 2.5c2.6 2.6 3.9 5.8 3.9 9.5S14.6 18.9 12 21.5C9.4 18.9 8.1 15.7 8.1 12S9.4 5.1 12 2.5z" />
    </svg>
  );
}

function Cursor({ color }: { color: string }) {
  return (
    <svg width="18" height="20" viewBox="0 0 18 20" fill="none">
      <path d="M1.5 1.5l14 7.2-6.3 1.6-3 6.4L1.5 1.5z" fill={color} stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

export function domainOf(link?: string) {
  if (!link) return null;
  try {
    return new URL(link).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}
