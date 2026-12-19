import { ArrowRight } from "lucide-react";
import L from "./L";
import { useT, useLocale } from "../../lib/useT";
import { scrollToId } from "../../lib/smoothScroll";
import { GOOGLE_REVIEWS } from "../../lib/reviews";
import { getProject } from "../../lib/projects";
import { mark } from "../../lib/i18nMark";
import MotionToggle from "./MotionToggle";
import MadeInLuxembourg from "./MadeInLuxembourg";
import HeroStage from "./HeroStage";

/**
 * Der Hero, seit dem 25.11.2026 mit einer einzigen Aufgabe: ein Luxemburger
 * Unternehmer erkennt sofort, dass er bei DEEV eine Website in Auftrag geben
 * kann, sieht ein echtes Beispiel und kann direkt anfragen.
 *
 * Links: kleine Zeile, feste Ueberschrift (das echte <h1>, nichts rotiert
 * mehr), Unterzeile, der Hauptknopf "Website-Projekt anfragen", ein
 * Textlink zur Projektauswahl (#projects) und darunter die Google-Bewertung.
 * Rechts: ein echtes Kundenprojekt (Bureau Immobilier Feltes) als Buehne
 * (HeroStage.tsx, seit dem 06.12.2026: Desktop und Telefon, markiert wie im
 * Designwerkzeug); Bild und Name fuehren zur Fallstudie. Auf dem Telefon
 * kommen Ueberschrift, Text und Knopf zuerst, das Bild danach.
 *
 * Bewegung bleibt die vorhandene: Orbs (OrbField), die Zeile steigt aus der
 * Maske (.line-mask), der Rest blendet ein (.m-fade-up), die Vorschau neigt
 * sich zum Zeiger ([data-tilt]). "Bewegung anhalten" oben rechts.
 */

/** The project shown in the hero. A real client, with its own case study. */
export const HERO_PROJECT = "bureau-immobilier-feltes";

export default function Hero() {
  const t = useT();
  const h = t.web.hero;
  const project = getProject(HERO_PROJECT);

  return (
    <section className="relative" aria-labelledby="hero-title">
      {/* Feines Konstruktionsraster hinter dem Hero, nur im hellen Modus. */}
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      {/* Pause fuer alle Bewegung (WCAG 2.2.2), oben rechts unter der
          Navigation. */}
      <MotionToggle className="absolute z-10 right-4 top-[84px] md:right-6 md:top-[96px]" />

      <div
        className="relative mx-auto w-full flex flex-col justify-center lg:min-h-[min(100svh,960px)]"
        style={{
          maxWidth: "var(--container)",
          paddingInline: "var(--gutter)",
          paddingTop: "calc(68px + clamp(40px, 7vh, 104px))",
          paddingBottom: "clamp(32px, 6vh, 72px)",
        }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] items-center gap-x-14 gap-y-10">
          <div className="min-w-0">
            <div
              className="m-fade-up flex items-center gap-4 eyebrow-mono uppercase text-[var(--text-low)]"
              style={{ fontSize: "var(--t-label)", letterSpacing: "0.16em" }}
            >
              <span className="h-px w-10 bg-[var(--line-strong)]" aria-hidden="true" />
              <span>{h.eyebrow}</span>
            </div>
            <h1
              id="hero-title"
              className="display text-[var(--text-hi)] mt-6 mb-0"
              style={{ fontSize: "clamp(2.35rem, 1.1rem + 3.3vw, 4.4rem)", lineHeight: 1.04, letterSpacing: "-0.035em", maxWidth: "15ch" }}
            >
              <span className="line-mask">
                <span>{mark(h.title, "g-text")}</span>
              </span>
            </h1>
            {/* Seit dem 19.12.2026 ein kompakter Block (Wunsch des Inhabers:
                vorher zu gross und zu breit, lange Flatterzeilen): kleiner,
                so breit wie die Ueberschrift, Zeilen gleichmaessig umbrochen. */}
            <p
              className="hero-lead m-fade-up text-[var(--text)] mt-6 mb-0"
              style={{ animationDelay: "0.2s" }}
            >
              {h.lead}
            </p>
            <div className="m-fade-up mt-8 flex flex-col sm:flex-row sm:items-center gap-x-7 gap-y-4" style={{ animationDelay: "0.3s" }}>
              <L
                to="/contact?interest=website"
                data-cta="project_request"
                data-cta-at="hero"
                className="btn-grad m-arrow inline-flex items-center justify-center gap-2.5 px-7 text-white font-semibold rounded-full"
                style={{ height: 56, fontSize: "var(--t-body)" }}
              >
                {h.primary}
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
              </L>
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToId("projects");
                }}
                className="group inline-flex self-start items-center gap-2 py-1 font-medium text-[var(--text-hi)] underline underline-offset-[6px] decoration-[var(--line-strong)] hover:decoration-[var(--signal-text)] transition-colors duration-[var(--dur-1)]"
                style={{ fontSize: "var(--t-body)" }}
              >
                {h.secondary}
                <ArrowRight className="w-4 h-4 rotate-90 transition-transform duration-[var(--dur-1)] group-hover:translate-y-0.5" strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>

          </div>

          {project?.image && <HeroStage project={project} />}
        </div>

        {/* Seit dem 18.12.2026 eine eigene Zeile unter beiden Spalten
            (Wunsch des Inhabers: "structure the hero better"): vier gleiche
            Felder, jedes ein Beleg. Vorher standen Bewertung und Label neben
            dem Knopf und brachen bei 1280px in zwei Zeilen. */}
        <HeroProof />
      </div>
    </section>
  );
}

/**
 * Die Belegleiste unter dem Hero: Google-Bewertung (nur mit echten Zahlen
 * aus lib/reviews.ts), das Label "Made in Luxembourg", "+20"
 * Kundenprojekte (Angabe des Inhabers vom 18.12.2026; die Website zeigt
 * nicht alle davon) und die vier Sprachen DE, FR, EN, LU. Ein Raster aus vier gleichen Feldern mit
 * feinen Trennlinien; auf dem Telefon zwei mal zwei.
 */
function HeroProof() {
  const t = useT();
  const locale = useLocale();
  const pr = t.web.hero.proof;
  const value = "display text-[var(--text-hi)] block";
  const valueStyle = { fontSize: "clamp(1.5rem, 1.1rem + 1vw, 2.125rem)", lineHeight: 1.05, letterSpacing: "-0.02em" } as const;
  const label = "block mt-1.5 text-[var(--text-mid)]";
  const cell = "hero-proof-cell min-w-0 py-5 sm:py-6";

  return (
    <ul
      className="hero-proof m-fade-up m-0 p-0 list-none grid grid-cols-2 lg:grid-cols-4 mt-12 lg:mt-16 border-t border-[var(--line-strong)]"
      aria-label={pr.label}
      style={{ animationDelay: "0.45s" }}
    >
      {GOOGLE_REVIEWS && (
        <li className={cell}>
          <a
            href={GOOGLE_REVIEWS.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block hover:text-[var(--text-hi)]"
          >
            <span className="flex items-center gap-3">
              <span className={value} style={valueStyle}>
                {GOOGLE_REVIEWS.rating.toLocaleString(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
              </span>
              <Stars rating={GOOGLE_REVIEWS.rating} />
            </span>
            <span className={`${label} flex items-center gap-1.5 group-hover:text-[var(--text-hi)] underline-offset-4 group-hover:underline`} style={{ fontSize: "var(--t-small)" }}>
              <GoogleG />
              {pr.reviews(GOOGLE_REVIEWS.count)}
              <span className="sr-only">
                {" "}
                ({t.home.intro.reviewsAria(
                  GOOGLE_REVIEWS.rating.toLocaleString(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
                  GOOGLE_REVIEWS.count,
                )})
              </span>
            </span>
          </a>
        </li>
      )}
      <li className={`${cell} flex items-center gap-3.5`}>
        <MadeInLuxembourg decorative className="h-10 w-[50px] sm:h-12 sm:w-[60px] shrink-0 text-[var(--text-hi)]" />
        <span className="min-w-0">
          <span className="block text-[var(--text-hi)] font-medium leading-tight" style={{ fontSize: "var(--t-small)" }}>
            Made in Luxembourg
          </span>
          <span className={label} style={{ fontSize: "var(--t-small)", marginTop: 2 }}>
            {t.site.footer.certified}
          </span>
        </span>
      </li>
      <li className={cell}>
        <L to="/work" className="group block">
          <span className={value} style={valueStyle}>
            {pr.projectsCount}
          </span>
          <span className={`${label} group-hover:text-[var(--text-hi)] underline-offset-4 group-hover:underline`} style={{ fontSize: "var(--t-small)" }}>
            {pr.projects}
          </span>
        </L>
      </li>
      <li className={cell}>
        <span className={`${value} proof-langs`} style={valueStyle}>
          {pr.languages}
        </span>
        <span className={label} style={{ fontSize: "var(--t-small)" }}>
          {pr.languagesNote}
        </span>
      </li>
    </ul>
  );
}

/** Fuenf Sterne, anteilig gefuellt. */
function Stars({ rating }: { rating: number }) {
  const pct = Math.max(0, Math.min(100, (rating / 5) * 100));
  const row = (fill: string) => (
    <span className="flex gap-0.5" aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill={fill}>
          <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z" />
        </svg>
      ))}
    </span>
  );
  return (
    <span className="relative inline-flex" aria-hidden="true">
      {row("var(--line-strong)")}
      <span className="absolute inset-0 overflow-hidden" style={{ width: `${pct}%` }}>
        {row("#fbbc04")}
      </span>
    </span>
  );
}

/** Googles "G", als Herkunftsangabe der Bewertung. */
function GoogleG() {
  return (
    <svg width="16" height="16" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.3-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.3-.4-3.5z" />
    </svg>
  );
}
