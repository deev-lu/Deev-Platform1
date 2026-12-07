import { Suspense, lazy, useEffect, type ComponentType } from "react";
import { ArrowRight, Plus } from "lucide-react";
import L from "./L";
import ProjectCard from "./ProjectCard";
import { useT, useLocale } from "../../lib/useT";
import { PROJECTS } from "../../lib/projects";
import { track } from "../../lib/analytics";
import AiHero from "./AiHero";

/**
 * Die drei Leistungsseiten, aus einer Vorlage.
 *
 * Gemeinsam ist ihnen der Aufbau: Problem, Umfang, passende Referenzen,
 * Anfrage. Unterschiedlich ist alles, was dazwischen steht, und genau darum
 * geht es: drei Seiten mit demselben Text unter verschiedenen Überschriften
 * wären austauschbare SEO-Masse, und ein Käufer merkt das sofort.
 *
 * Die ausgelagerten Startseitenblöcke hängen hier, wo sie hingehören: der
 * Workshop bei KI, die Systemschichten und Billovio bei individueller
 * Software. Sie sind lazy, damit eine Seite nicht den Code der anderen lädt.
 */

export type ServiceKey = "websites" | "ai" | "software" | "marketing";

const SystemStack = lazy(() => import("./SystemStack"));
const AiConcepts = lazy(() => import("./AiConcepts"));
const DataFlow = lazy(() => import("./DataFlow"));
const DocumentToData = lazy(() => import("./DocumentToData"));
const AiFoundation = lazy(() => import("./AiFoundation"));
const AgentRun = lazy(() => import("./AgentRun"));
const AiGovernance = lazy(() => import("./AiGovernance"));
const RagDemo = lazy(() => import("./RagDemo"));
const BillovioFeature = lazy(() => import("./BillovioFeature"));
const MarketingServices = lazy(() => import("./MarketingServices"));
// Der KI-Film stand bis zum 25.11.2026 auf der Startseite.
const AiFilm = lazy(() => import("./AiFilm"));

/** Welcher ausgelagerte Block auf welcher Seite landet. */
const EXTRAS: Record<ServiceKey, ComponentType[]> = {
  websites: [],
  // Die Reihenfolge folgt der Schicht im Kopf von unten nach oben: erst
  // das Fundament, dann was darauf laeuft (RAG, Agenten, Analyse, Dokumente),
  // dann wie es kontrolliert wird, zuletzt wie ein Projekt geplant wird.
  ai: [AiFilm, AiFoundation, RagDemo, AgentRun, DataFlow, DocumentToData, AiGovernance, AiConcepts],
  software: [SystemStack, BillovioFeature],
  // Der Marketingblock stand auf /services zwischen drei anderen
  // Uebersichten. Hier ist er der Inhalt der Seite, nicht ein Abschnitt
  // unter vielen.
  marketing: [MarketingServices],
};

/** Welche Projekte als Beleg zu welchem Weg passen. */
/** Which option the contact form opens on from each service page. */
const CONTACT_INTEREST: Record<ServiceKey, string> = {
  websites: "website",
  ai: "ai",
  software: "software",
  marketing: "marketing",
};

const MATCHES: Record<ServiceKey, string[]> = {
  websites: ["website", "branding"],
  ai: ["platform"],
  software: ["platform"],
  marketing: ["website", "onlineStore"],
};

export default function ServiceDetail({ service }: { service: ServiceKey }) {
  const t = useT();
  const locale = useLocale();
  const s = t.pages.servicePages[service];

  // Belege aus dem echten Portfolio, nicht aus einer gepflegten Extraliste:
  // so kann eine Leistungsseite keine Referenz zeigen, die es nicht gibt.
  // Auf der Website-Seite seit dem 26.11.2026 alle Kundenwebsites und
  // Onlineshops (Wunsch des Inhabers), auf den anderen drei passende.
  const related =
    service === "websites"
      ? PROJECTS.filter((p) => p.image && !p.ownProduct && p.services?.some((s) => s === "website" || s === "ecommerce"))
      : PROJECTS.filter((p) => p.image && p.scope?.some((sc) => MATCHES[service].includes(sc))).slice(0, 3);

  // Welcher der drei Wege wird tatsächlich geöffnet? Ohne diese Zahl ist die
  // Aufteilung in drei Seiten eine Behauptung über das Interesse der Besucher.
  useEffect(() => {
    track("service_view", { service, locale });
  }, [service, locale]);

  return (
    <main className="min-h-screen pt-[68px]">
      {/* Die KI-Seite hat ihren eigenen Kopf mit der operativen Schicht. */}
      {service === "ai" ? <AiHero /> : <header
        className="mx-auto"
        style={{ maxWidth: "var(--container)", paddingInline: "var(--gutter)", paddingBlock: "var(--section-y)" }}
      >
        <div className="flex items-center gap-4 mb-9">
          <span className="h-px w-10 bg-[var(--line-strong)]" />
          <span
            className="eyebrow-mono uppercase text-[var(--text-low)]"
            style={{ fontSize: "var(--t-label)", letterSpacing: "0.16em" }}
          >
            {s.eyebrow}
          </span>
        </div>

        <h1
          className="text-[var(--text-hi)] font-medium"
          style={{ fontSize: "var(--t-h1)", lineHeight: 1.06, letterSpacing: "-0.03em", maxWidth: "22ch" }}
        >
          {s.title}
        </h1>
        <p
          className="text-[var(--text-mid)] mt-6"
          style={{ fontSize: "var(--t-lead)", lineHeight: 1.45, maxWidth: "58ch" }}
        >
          {s.lead}
        </p>

        {/* Das Problem in den Worten des Käufers, bevor irgendeine Leistung
            genannt wird. Wer sich nicht wiedererkennt, spart sich die Seite. */}
        <div className="mt-14">
          <div
            className="eyebrow-mono uppercase text-[var(--text-low)] pb-4 mb-7 border-b border-[var(--line)]"
            style={{ fontSize: "var(--t-label)", letterSpacing: "0.16em" }}
          >
            {t.pages.servicePages.problemsLabel}
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {s.problems.map((problem) => (
              <li
                key={problem}
                className="card-glow border border-[var(--line)] bg-[var(--surface-1)] p-7 text-[var(--text-hi)]"
                style={{ borderRadius: "var(--radius-1)", fontSize: "var(--t-body)", lineHeight: 1.45 }}
              >
                {problem}
              </li>
            ))}
          </ul>
        </div>
      </header>}

      {/* Die von der Startseite ausgelagerten Blöcke. */}
      {EXTRAS[service].map((Block, i) => (
        <Suspense key={i} fallback={<div style={{ minHeight: "40vh" }} />}>
          <Block />
        </Suspense>
      ))}

      {/* Belege aus dem Portfolio. */}
      {related.length > 0 && (
        <section
          className="mx-auto"
          style={{ maxWidth: "var(--container)", paddingInline: "var(--gutter)", paddingBottom: "var(--section-y)" }}
        >
          <div
            className="eyebrow-mono uppercase text-[var(--text-low)] pb-4 mb-8 border-b border-[var(--line)]"
            style={{ fontSize: "var(--t-label)", letterSpacing: "0.16em" }}
          >
            {t.pages.servicePages.workLabel}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
            {related.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </section>
      )}

      {/* Die haeufigen Fragen zur Website (seit dem 07.12.2026): sichtbar,
          damit Besucher, Google und KI-Antworten dieselben Antworten lesen.
          Die Prerender-Stufe gibt sie zusaetzlich als FAQPage aus. */}
      {service === "websites" && <WebsiteFaq />}

      <section
        className="mx-auto"
        style={{ maxWidth: "var(--container)", paddingInline: "var(--gutter)", paddingBottom: "var(--section-y)" }}
      >
        <div
          className="card-glow border border-[var(--line)] bg-[var(--surface-1)] p-8 sm:p-12 flex flex-wrap items-center justify-between gap-6"
          style={{ borderRadius: "var(--radius-1)" }}
        >
          <h2
            className="text-[var(--text-hi)] font-medium"
            style={{ fontSize: "var(--t-h3)", lineHeight: 1.2, letterSpacing: "-0.015em", maxWidth: "24ch" }}
          >
            {service === "ai" ? t.home.aiHero.cta : t.pages.servicePages.cta}
          </h2>
          <L
            to={`/contact?interest=${CONTACT_INTEREST[service]}`}
            className="group inline-flex items-center gap-2 h-12 px-6 bg-[var(--signal)] text-white font-medium"
            style={{ fontSize: "var(--t-small)", borderRadius: "var(--radius-1)" }}
          >
            {t.home.hero.ctaPrimary}
            <ArrowRight className="w-4 h-4 transition-transform duration-[var(--dur-1)] group-hover:translate-x-1" strokeWidth={1.5} />
          </L>
        </div>
      </section>
    </main>
  );
}

/** Fragen und Antworten aus web.faq, als aufklappbare Liste. Der Text steht
 *  im Dokument, auch wenn eine Frage zu ist. */
function WebsiteFaq() {
  const t = useT();
  const f = t.web.faq;
  return (
    <section
      aria-labelledby="website-faq-title"
      className="mx-auto"
      style={{ maxWidth: "var(--container)", paddingInline: "var(--gutter)", paddingBottom: "var(--section-y)" }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-12 gap-y-8">
        <div className="lg:col-span-4">
          <div
            className="eyebrow-mono uppercase text-[var(--text-low)]"
            style={{ fontSize: "var(--t-label)", letterSpacing: "0.16em" }}
          >
            {f.eyebrow}
          </div>
          <h2
            id="website-faq-title"
            className="display text-[var(--text-hi)] mt-5 mb-0"
            style={{ fontSize: "clamp(1.75rem, 1.1rem + 1.8vw, 2.75rem)", lineHeight: 1.08, letterSpacing: "-0.025em", maxWidth: "16ch" }}
          >
            {f.title}
          </h2>
        </div>
        <div className="lg:col-span-8 border-t border-[var(--line)]">
          {f.items.map((item) => (
            <details key={item.q} className="faq-item group border-b border-[var(--line)]">
              <summary className="flex items-start justify-between gap-6 py-5 cursor-pointer list-none text-[var(--text-hi)] font-medium" style={{ fontSize: "1.125rem", lineHeight: 1.4 }}>
                <h3 className="m-0 font-medium" style={{ fontSize: "inherit", lineHeight: "inherit" }}>{item.q}</h3>
                <Plus className="shrink-0 mt-1 w-5 h-5 text-[var(--signal-text)] transition-transform duration-[var(--dur-1)] group-open:rotate-45" strokeWidth={1.75} aria-hidden="true" />
              </summary>
              <p className="m-0 pb-6 pr-10 text-[var(--text)]" style={{ fontSize: "var(--t-body)", lineHeight: 1.65, maxWidth: "68ch" }}>
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
