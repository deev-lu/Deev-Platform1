import { Suspense, lazy, useMemo } from "react";

// Die Videos der Arbeit, bis zum 25.11.2026 auf der Startseite. Erst beim
// Abspielen wird etwas von YouTube geladen (LiteYouTube).
const InMotion = lazy(() => import("./InMotion"));
import { motion } from "motion/react";
import L from "./L";
import ProjectCard from "./ProjectCard";
import { useT } from "../../lib/useT";
import { PROJECTS } from "../../lib/projects";
import { WORK_CATEGORIES, categoryPath, inCategory } from "../../lib/workCategories";
import { useReduceMotion } from "../../lib/motionPref";

/**
 * /work — the portfolio as a page of its own.
 *
 * The homepage carries one project at a time. This is where all of them live,
 * split by the kind of work rather than listed flat, because "websites",
 * "online stores" and "web apps" are three different questions a visitor
 * arrives with.
 *
 * Built for the phone first: one card per row, each one large enough to read
 * the work in, filters as a scrollable rail rather than a wrapped block of
 * chips, and the count of what you are looking at. Two and three columns come
 * later, at the widths that can hold them.
 */

export default function WorkIndex({ categorySlug = "" }: { categorySlug?: string }) {
  const t = useT();
  const reduce = useReduceMotion();

  // The category comes from the route, so the URL is always the truth about
  // what is on screen and every category can be linked to directly.
  const current = WORK_CATEGORIES.find((c) => c.slug === categorySlug) ?? WORK_CATEGORIES[0];

  // PROJECTS already arrives ordered: screenshots first, newest within that.
  // Re-sorting on year here would undo it and put the plates back on top.
  const all = useMemo(() => [...PROJECTS], []);
  const shown = all.filter((p) => inCategory(p, current.tag));
  const countFor = (tag: string | null) => all.filter((p) => inCategory(p, tag)).length;


  return (
    <main className="min-h-screen pt-[68px]">
      <header
        className="mx-auto"
        style={{ maxWidth: "var(--container)", paddingInline: "var(--gutter)", paddingBlock: "var(--section-y)" }}
      >
        <div className="flex items-center gap-4 mb-10">
          <span className="h-px w-10 bg-[var(--line-strong)]" />
          <span
            className="eyebrow-mono uppercase text-[var(--text-low)]"
            style={{ fontSize: "var(--t-label)", letterSpacing: "0.16em" }}
          >
            {t.pages.work.eyebrow}
          </span>
        </div>

        <h1
          className="text-[var(--text-hi)] font-medium"
          style={{ fontSize: "var(--t-h1)", lineHeight: 1.02, letterSpacing: "-0.03em", maxWidth: "14ch" }}
        >
          {t.pages.work.title}
        </h1>

        <p
          className="text-[var(--text-mid)] mt-6"
          style={{ fontSize: "var(--t-lead)", lineHeight: 1.45, maxWidth: "46ch" }}
        >
          {t.pages.work.lead}
        </p>

        {/* A rail, not a wrapped block: on a phone it scrolls sideways with
            the thumb instead of stacking into three rows of chips. */}
        <div className="mt-12 -mx-[var(--gutter)] px-[var(--gutter)] overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-2 min-w-max pb-1">
            {WORK_CATEGORIES.filter((c) => countFor(c.tag) > 0).map((c) => {
              const active = c.slug === current.slug;
              return (
                <L
                  key={c.key}
                  to={categoryPath(c.slug)}
                  aria-current={active ? "page" : undefined}
                  className={`eyebrow-mono uppercase inline-flex items-center gap-2 h-11 px-5 border transition-colors duration-[var(--dur-1)] ${
                    active
                      ? "bg-[var(--signal)] border-[var(--signal)] text-white"
                      : "border-[var(--line)] text-[var(--text-mid)] hover:border-[var(--line-strong)] hover:text-[var(--text-hi)]"
                  }`}
                  style={{ fontSize: "var(--t-label)", letterSpacing: "0.16em", borderRadius: "var(--radius-1)" }}
                >
                  {/* Ohne Zahl. Die Gesamtzahl der gezeigten Projekte ist
                      keine oeffentliche Aussage: das Portfolio ist eine
                      Auswahl, keine Bilanz. */}
                  {t.pages.work.filters[c.key]}
                </L>
              );
            })}
          </div>
        </div>
      </header>

      <div
        className="mx-auto pb-[var(--section-y)]"
        style={{ maxWidth: "var(--container)", paddingInline: "var(--gutter)" }}
      >
        {/* Seit dem 30.11.2026 ein ruhiges, gleichmaessiges Raster aus
            derselben Karte wie auf den Leistungsseiten (ProjectCard). Die
            grosse erste Kachel ist weg: ihre Aufnahme war fuer die Breite zu
            klein und wurde unscharf angeschnitten. */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-12">
          {shown.map((p, i) => (
            <motion.div
              key={p.slug}
              initial={reduce ? undefined : { opacity: 0, y: 18 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: Math.min(i % 3, 2) * 0.06, ease: [0.16, 1, 0.3, 1] }}
            >
              <ProjectCard project={p} headingLevel={2} />
            </motion.div>
          ))}
        </div>

      </div>
      {!categorySlug && (
        <Suspense fallback={null}>
          <InMotion />
        </Suspense>
      )}
    </main>
  );
}
