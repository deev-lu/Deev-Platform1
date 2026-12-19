import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight, BadgeEuro, Phone } from "lucide-react";
import L from "./L";
import { useT, useLocale } from "../../lib/useT";
import { getProject, sectorOf, type Project } from "../../lib/projects";
import { FOUNDERS, TEAM_READY } from "../../lib/team";
import { WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from "../../lib/whatsapp";
import WebsiteRequestForm from "./WebsiteRequestForm";
import { MORE_SERVICES } from "../../lib/serviceSections";

/**
 * Die Startseite seit dem 25.11.2026, nach dem Hero: drei Kundenprojekte
 * (01), seit dem 06.12.2026 was eine DEEV-Website ausmacht (02,
 * HomePrinciples.tsx), die weiteren Leistungen (03), der Ablauf (04), die
 * Budgetorientierung (05), der persoenliche Kontakt mit Sven und Fabio samt
 * kurzer Anfrage (06). Website-Projekte sind das Hauptgeschaeft; alles
 * andere hat eine eigene Seite und steht hier nur als Wegweiser.
 *
 * Die nummerierten Augenbrauen folgen dieser Reihenfolge (SectionTicks liest
 * sie). Alte Kampagnenanker bleiben erreichbar: #portfolio bei den
 * Projekten, #pricing und #project-builder beim Budget, #about beim Kontakt.
 */

export const wrap = { maxWidth: "var(--container)", paddingInline: "var(--gutter)" } as const;

export function Eyebrow({ n, children }: { n: string; children: ReactNode }) {
  return (
    <div className="flex items-center gap-4 eyebrow-mono uppercase text-[var(--text-low)]" style={{ fontSize: "var(--t-label)", letterSpacing: "0.16em" }}>
      <span className="h-px w-10 bg-[var(--line-strong)]" aria-hidden="true" />
      <span>
        <span className="text-[var(--metal)]">{n}</span> / {children}
      </span>
    </div>
  );
}

/** Homepage section headings: large, one statement each (since 30 Nov 2026). */
export const h2Style = { fontSize: "clamp(2.25rem, 1.1rem + 3.4vw, 4.25rem)", lineHeight: 1.02, letterSpacing: "-0.03em" } as const;

/**
 * A heading with one word drawn as an outline: "Drei Websites. ((Live)) im
 * Einsatz." The outlined part is ordinary text (design.css, .outline-word).
 */
export function Outlined({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\(\(.+?\)\))/).map((part, i) =>
        part.startsWith("((") ? (
          <span key={i} className="outline-word">
            {part.slice(2, -2)}
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}

/* ── 01 Projekte ──────────────────────────────────────────────────────── */

/** The three projects, in this order. Facts and screenshots from projects.data.json. */
export const HOME_PROJECTS = ["bureau-immobilier-feltes", "fachinstitut-tierheilkunde", "vino-amore"] as const;

export function HomeProjects() {
  const t = useT();
  const p = t.web.projects;
  const projects = HOME_PROJECTS.map((slug) => getProject(slug)).filter((x): x is Project => Boolean(x?.image));

  return (
    <section id="projects" aria-labelledby="projects-title" style={{ paddingBlock: "var(--section-pad)", scrollMarginTop: 72 }}>
      {/* Alter Anker aus Kampagnen und fremden Links. */}
      <span id="portfolio" aria-hidden="true" />
      <div className="mx-auto" style={wrap}>
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div>
            <Eyebrow n="01">{p.eyebrow}</Eyebrow>
            <h2 id="projects-title" className="display text-[var(--text-hi)] mt-6 mb-0" style={{ ...h2Style, maxWidth: "20ch" }}>
              <Outlined text={p.title} />
            </h2>
            <p className="text-[var(--text-mid)] mt-5 mb-0" style={{ fontSize: "var(--t-lead)", lineHeight: 1.5, maxWidth: "48ch" }}>
              {p.lead}
            </p>
          </div>
          <L
            to="/work"
            className="btn-ghost self-start lg:self-auto shrink-0 inline-flex items-center gap-2 h-11 px-5 rounded-full font-medium"
            style={{ fontSize: "var(--t-small)" }}
          >
            {p.all}
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
          </L>
        </div>

        <ul className="m-0 p-0 list-none flex flex-col gap-14 lg:gap-20 mt-10 lg:mt-16">
          {projects.map((project) => (
            <li key={project.slug}>
              <ProjectRow project={project} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ProjectRow({ project }: { project: Project }) {
  const t = useT();
  const locale = useLocale();
  const p = t.web.projects;
  const href = `/work/${project.slug}`;

  return (
    /* Seit dem 30.11.2026 ruhiger: die Aufnahme ohne Browserrahmen in
       runden Ecken, immer links; rechts Branche und Jahr, Name, ein Satz,
       ein Link. Die ganze Zeile fuehrt zur Fallstudie (der Titel-Link deckt
       sie mit ::after ab), also ein Ziel und ein Tabstopp. */
    <article className="group relative grid grid-cols-1 lg:grid-cols-12 gap-x-12 gap-y-6 items-center">
      <div
        className="lift-soft relative min-w-0 lg:col-span-7 overflow-hidden border border-[var(--line)] bg-[var(--surface-1)] transition-colors duration-[var(--dur-2)] group-hover:border-[var(--line-strong)]"
        style={{ aspectRatio: "12 / 7", borderRadius: "var(--radius-2)" }}
      >
        <img
          src={project.image}
          srcSet={project.srcSet}
          sizes="(min-width: 1024px) 56vw, 72vw"
          alt=""
          width={1200}
          height={750}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
        />
      </div>

      <div className="min-w-0 lg:col-span-5">
        <p className="m-0 text-[var(--text-mid)]" style={{ fontSize: "var(--t-small)" }}>
          {sectorOf(project, locale)} · {project.year}
        </p>
        <h3 className="display text-[var(--text-hi)] mt-2 mb-0" style={{ fontSize: "clamp(1.5rem, 1.1rem + 1.2vw, 2.25rem)", lineHeight: 1.1, letterSpacing: "-0.02em" }}>
          <L
            to={href}
            className="after:absolute after:inset-0 after:z-10 focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-8 focus-visible:after:outline-[var(--signal-text)] focus-visible:after:rounded-[var(--radius-2)]"
          >
            {project.title}
          </L>
        </h3>
        <p className="text-[var(--text)] mt-4 mb-0" style={{ fontSize: "var(--t-body)", lineHeight: 1.6, maxWidth: "44ch" }}>
          {p.items[project.slug]}
        </p>
        <span className="inline-flex items-center gap-2 mt-6 font-medium text-[var(--signal-text)]" style={{ fontSize: "var(--t-small)" }} aria-hidden="true">
          {p.caseCta}
          <ArrowRight className="w-4 h-4 transition-transform duration-[var(--dur-1)] group-hover:translate-x-1" strokeWidth={1.5} />
        </span>
      </div>
    </article>
  );
}

/* ── 02 Ablauf ────────────────────────────────────────────────────────── */

export function HomeProcess() {
  const t = useT();
  const p = t.web.process;
  return (
    <section id="process" aria-labelledby="process-title" style={{ paddingBlock: "var(--section-pad)" }}>
      <div className="mx-auto" style={wrap}>
        <Eyebrow n="04">{p.eyebrow}</Eyebrow>
        <h2 id="process-title" className="display text-[var(--text-hi)] mt-6 mb-0" style={{ ...h2Style, maxWidth: "24ch" }}>
          <Outlined text={p.title} />
        </h2>
        {/* Eine Linie, vier Knoten: auf dem Desktop waagerecht, auf dem
            Telefon senkrecht. Ein Diagramm, keine vier Karten. */}
        <ol className="m-0 p-0 list-none grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 mt-12 lg:mt-16">
          {p.steps.map((s, i) => (
            <li key={s.title} className="relative pl-12 lg:pl-0 lg:pt-12">
              <span aria-hidden="true" className="absolute left-[15px] top-8 bottom-[-40px] w-px bg-[var(--line-strong)] lg:hidden" style={{ display: i === p.steps.length - 1 ? "none" : undefined }} />
              <span aria-hidden="true" className="hidden lg:block absolute left-8 right-[-32px] top-[15px] h-px bg-[var(--line-strong)]" style={{ display: i === p.steps.length - 1 ? "none" : undefined }} />
              <span
                aria-hidden="true"
                className={`absolute left-0 top-0 w-8 h-8 rounded-full flex items-center justify-center eyebrow-mono ${i === 0 ? "bg-[var(--signal)] text-white" : "border border-[var(--line-strong)] bg-[var(--surface-0)] text-[var(--text-hi)]"}`}
                style={{ fontSize: "0.75rem" }}
              >
                {i + 1}
              </span>
              <h3 className="text-[var(--text-hi)] font-medium m-0" style={{ fontSize: "1.25rem", lineHeight: 1.25 }}>
                {s.title}
              </h3>
              <p className="text-[var(--text-mid)] mt-3 mb-0" style={{ fontSize: "var(--t-small)", lineHeight: 1.6, maxWidth: "40ch" }}>
                {s.copy}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ── 03 Budget ────────────────────────────────────────────────────────── */

export function HomeBudget() {
  const t = useT();
  const b = t.web.budget;
  const g = t.home.budget;
  return (
    <section id="pricing" aria-labelledby="budget-title" style={{ paddingBlock: "var(--section-pad)" }}>
      <span id="project-builder" aria-hidden="true" />
      <div className="mx-auto" style={wrap}>
        <Eyebrow n="05">{b.eyebrow}</Eyebrow>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mt-8">
          {/* Seit dem 06.12.2026 ein leuchtend blaues Feld: ein Moment Farbe
              auf der hellen Seite, mit dem Rechner als Einladung. */}
          <div className="budget-panel lg:col-span-7 relative overflow-hidden p-8 sm:p-10 flex flex-col" style={{ borderRadius: "var(--radius-2)" }}>
            <span className="budget-panel-grid pointer-events-none absolute inset-0" aria-hidden="true" />
            <h2 id="budget-title" className="relative display text-white m-0" style={{ ...h2Style, fontSize: "clamp(2rem, 1.1rem + 2.4vw, 3.25rem)", maxWidth: "16ch" }}>
              <Outlined text={b.title} />
            </h2>
            <p className="relative text-white mt-5 mb-9" style={{ fontSize: "var(--t-body)", lineHeight: 1.6, maxWidth: "52ch" }}>
              {b.lead}
            </p>
            <L
              to="/project?type=website"
              data-cta="price_estimate"
              data-cta-at="home_budget"
              className="relative m-arrow mt-auto self-start inline-flex items-center gap-2.5 px-7 bg-white text-[#0b1530] hover:bg-[#e8f0ff] font-semibold rounded-full shadow-[0_14px_30px_-12px_rgba(11,21,48,0.5)] transition-colors duration-[var(--dur-1)]"
              style={{ height: 54, fontSize: "var(--t-small)" }}
            >
              {b.cta}
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </L>
          </div>
          {/* Die Foerderung: getrennt, und als Moeglichkeit, nicht als Zusage. */}
          <div className="lift-soft lg:col-span-5 border border-[var(--positive)]/35 bg-[var(--surface-1)] p-8 sm:p-10 flex flex-col" style={{ borderRadius: "var(--radius-2)" }}>
            <BadgeEuro className="w-5 h-5 text-[var(--positive)] mb-6" strokeWidth={1.5} aria-hidden="true" />
            <h3 className="text-[var(--text-hi)] font-medium m-0" style={{ fontSize: "var(--t-h3)", lineHeight: 1.2 }}>
              {g.grantTitle}
            </h3>
            <p className="text-[var(--text-mid)] mt-4 mb-8" style={{ fontSize: "var(--t-small)", lineHeight: 1.6 }}>
              {g.grantBody}
            </p>
            <L to="/sme-packages" className="group mt-auto inline-flex items-center gap-2 text-[var(--positive)] font-medium self-start" style={{ fontSize: "var(--t-small)" }}>
              {g.grantCta}
              <ArrowRight className="w-4 h-4 transition-transform duration-[var(--dur-1)] group-hover:translate-x-1" strokeWidth={1.5} aria-hidden="true" />
            </L>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── 04 Kontakt ───────────────────────────────────────────────────────── */

export function HomeContact() {
  const t = useT();
  const c = t.web.contact;
  return (
    <section id="talk" aria-labelledby="talk-title" style={{ paddingBlock: "var(--section-pad) calc(var(--section-pad) * 1.25)" }}>
      <span id="about" aria-hidden="true" />
      <div className="mx-auto grid grid-cols-1 lg:grid-cols-12 gap-x-14 gap-y-10 items-start" style={wrap}>
        <div className="lg:col-span-5">
          <Eyebrow n="06">{c.eyebrow}</Eyebrow>
          <h2 id="talk-title" className="display text-[var(--text-hi)] mt-6 mb-0" style={{ ...h2Style, maxWidth: "14ch" }}>
            <Outlined text={c.title} />
          </h2>
          <p className="text-[var(--text-mid)] mt-5 mb-0" style={{ fontSize: "var(--t-body)", lineHeight: 1.6, maxWidth: "46ch" }}>
            {c.lead}
          </p>

          {TEAM_READY && (
            <ul className="m-0 p-0 list-none grid grid-cols-2 gap-4 mt-8 max-w-[420px]">
              {FOUNDERS.map((f) => (
                <li key={f.key} className="overflow-hidden border border-[var(--line)] bg-[var(--surface-1)]" style={{ borderRadius: "var(--radius-2)" }}>
                  <div className="relative aspect-square bg-[var(--surface-2)] flex items-end justify-center overflow-hidden">
                    <span aria-hidden="true" className="absolute w-[46%] h-[92%] rounded-full -rotate-[32deg] left-[22%] top-[2%] opacity-90" style={{ background: "linear-gradient(160deg, #2563f6, #1747c4)" }} />
                    <span aria-hidden="true" className="absolute w-[28%] h-[52%] rounded-full -rotate-[32deg] left-[58%] top-[30%] opacity-80" style={{ background: "linear-gradient(160deg, #3ce7fc, #2563f6)" }} />
                    <img
                      src={f.photo}
                      alt={t.home.founders.photoAlt(f.name, t.home.founders.role)}
                      width={400}
                      height={400}
                      loading="lazy"
                      decoding="async"
                      className="relative w-full h-full object-contain object-bottom"
                    />
                  </div>
                  <div className="px-4 py-3">
                    <div className="text-[var(--text-hi)] font-medium" style={{ fontSize: "var(--t-small)" }}>
                      {f.name}
                    </div>
                    <div className="eyebrow-mono uppercase text-[var(--text-low)] mt-1" style={{ fontSize: "var(--t-label)", letterSpacing: "0.14em" }}>
                      {t.home.founders.role}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}

          <p className="mt-8 mb-0 text-[var(--text-mid)]" style={{ fontSize: "var(--t-small)" }}>
            {c.call}{" "}
            <a href={`tel:+${WHATSAPP_NUMBER}`} className="inline-flex items-center gap-1.5 font-medium text-[var(--text-hi)] underline underline-offset-4 decoration-[var(--line-strong)] hover:decoration-[var(--signal-text)]">
              <Phone className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              {WHATSAPP_DISPLAY}
            </a>
          </p>
          <p className="mt-3 mb-0">
            <L to="/about" className="text-[var(--text-mid)] hover:text-[var(--text-hi)] underline underline-offset-4 decoration-[var(--line-strong)]" style={{ fontSize: "var(--t-small)" }}>
              {t.home.company.teamLink}
            </L>
          </p>
        </div>

        <div className="lift-soft lg:col-span-7 border border-[var(--line)] bg-[var(--surface-1)] p-6 sm:p-9" style={{ borderRadius: "var(--radius-2)" }}>
          <WebsiteRequestForm
            at="home"
            heading={
              <h3 className="text-[var(--text-hi)] font-medium m-0" style={{ fontSize: "var(--t-h3)", lineHeight: 1.2 }}>
                {c.formTitle}
              </h3>
            }
          />
        </div>
      </div>
    </section>
  );
}

/* ── 05 Weitere Leistungen ────────────────────────────────────────────── */

export function HomeMore() {
  const t = useT();
  const m = t.web.more;
  return (
    <section id="more" aria-labelledby="more-title" style={{ paddingBlock: "var(--section-pad)" }}>
      {/* Alte Anker (#cybersecurity, #film, #services) aus Links von
          aussen landen hier, beim Wegweiser auf die eigenen Seiten. */}
      <span id="cybersecurity" aria-hidden="true" />
      <span id="film" aria-hidden="true" />
      <span id="services" aria-hidden="true" />
      <div className="mx-auto" style={wrap}>
        <Eyebrow n="03">{m.eyebrow}</Eyebrow>
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mt-6">
          <h2 id="more-title" className="display text-[var(--text-hi)] m-0" style={{ ...h2Style, maxWidth: "16ch" }}>
            <Outlined text={m.title} />
          </h2>
          <p className="text-[var(--text-mid)] m-0" style={{ fontSize: "var(--t-body)", lineHeight: 1.6, maxWidth: "40ch" }}>
            {m.lead}
          </p>
        </div>
        {/* Seit dem 30.11.2026 eine ruhige Liste statt fuenf Kacheln: grosse
            Zeilen mit feinen Linien, rechts ein Pfeil im Kreis. */}
        <ul className="m-0 p-0 list-none mt-10 lg:mt-14 border-t border-[var(--line)]">
          {MORE_SERVICES.map(([key, to]) => (
            <li key={key} className="border-b border-[var(--line)]">
              <L to={to} className="group grid grid-cols-[minmax(0,1fr)_auto] md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)_auto] items-center gap-x-6 gap-y-1 py-5 md:py-7">
                <span
                  className="display text-[var(--text-hi)] group-hover:text-[var(--signal-text)] transition-colors duration-[var(--dur-1)]"
                  style={{ fontSize: "clamp(1.375rem, 1rem + 1.2vw, 2.125rem)", lineHeight: 1.15, letterSpacing: "-0.02em" }}
                >
                  {m.items[key].title}
                </span>
                <span className="col-start-1 row-start-2 md:col-start-2 md:row-start-1 text-[var(--text-mid)]" style={{ fontSize: "var(--t-small)", lineHeight: 1.5 }}>
                  {m.items[key].line}
                </span>
                <span
                  aria-hidden="true"
                  className="col-start-2 row-span-2 md:col-start-3 md:row-span-1 w-11 h-11 rounded-full border border-[var(--line-strong)] flex items-center justify-center text-[var(--text-hi)] group-hover:bg-[var(--signal)] group-hover:border-[var(--signal)] group-hover:text-white transition-colors duration-[var(--dur-2)]"
                >
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-[var(--dur-1)] group-hover:rotate-45" strokeWidth={1.5} />
                </span>
              </L>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
