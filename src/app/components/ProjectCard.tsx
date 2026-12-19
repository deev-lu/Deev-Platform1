import { ArrowUpRight } from "lucide-react";
import L from "./L";
import { useLocale } from "../../lib/useT";
import { sectorOf, type Project } from "../../lib/projects";

/**
 * Eine Projektkarte, seit dem 30.11.2026 ueberall dieselbe (/work, die
 * Kategorie-Seiten, /services/websites und die anderen Leistungsseiten):
 * die Aufnahme in festem Format mit runden Ecken, darunter Name und eine
 * ruhige Zeile "Branche · Jahr", rechts ein Pfeil. Kein Browserrahmen, keine
 * Grossbuchstaben-Zeile, die umbricht, kein zweiter Link im Bild: jede Karte
 * gleich hoch, ein Ziel (die Fallstudie). Die echte Website ist dort
 * verlinkt.
 *
 * Die ganze Karte ist klickbar ueber den Titel-Link (::after deckt sie ab),
 * damit es ein Ziel und einen Tabstopp gibt.
 */
export default function ProjectCard({
  project,
  headingLevel = 3,
}: {
  project: Project;
  /** The card title's heading level on this page. */
  headingLevel?: 2 | 3;
}) {
  const locale = useLocale();
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const sector = sectorOf(project, locale);

  return (
    <article className="group relative">
      <div
        className="lift-soft relative overflow-hidden border border-[var(--line)] bg-[var(--surface-1)] transition-colors duration-[var(--dur-2)] group-hover:border-[var(--line-strong)]"
        style={{ aspectRatio: "12 / 7", borderRadius: "var(--radius-2)" }}
      >
        {project.image ? (
          <img
            src={project.image}
            srcSet={project.srcSet}
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 72vw"
            alt=""
            width={1200}
            height={750}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
          />
        ) : (
          <div className="absolute inset-0 flex items-end p-6 bg-[var(--surface-2)]">
            <span className="text-[var(--text-mid)] font-medium" style={{ fontSize: "var(--t-body)" }}>
              {sector}
            </span>
          </div>
        )}
      </div>

      <div className="mt-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <Heading className="no-reveal m-0 text-[var(--text-hi)] font-medium truncate" style={{ fontSize: "1.0625rem", lineHeight: 1.35, letterSpacing: "-0.01em" }}>
            <L
              to={`/work/${project.slug}`}
              className="after:absolute after:inset-0 after:z-10 after:rounded-[var(--radius-2)] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-[var(--signal-text)]"
            >
              {project.title}
            </L>
          </Heading>
          <p className="m-0 mt-1 text-[var(--text-mid)] truncate" style={{ fontSize: "var(--t-small)" }}>
            {sector} · {project.year}
          </p>
        </div>
        <span
          aria-hidden="true"
          className="shrink-0 mt-0.5 w-9 h-9 rounded-full border border-[var(--line)] flex items-center justify-center text-[var(--text-mid)] group-hover:bg-[var(--signal)] group-hover:border-[var(--signal)] group-hover:text-white transition-colors duration-[var(--dur-2)]"
        >
          <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
        </span>
      </div>
    </article>
  );
}
