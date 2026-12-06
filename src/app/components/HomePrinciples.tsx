import type { CSSProperties } from "react";
import { Check } from "lucide-react";
import { useT } from "../../lib/useT";
import { Eyebrow, Outlined, h2Style, wrap } from "./HomeWebsite";
import MadeInLuxembourg from "./MadeInLuxembourg";

/**
 * 02, "Was eine DEEV-Website ausmacht" (seit dem 06.12.2026, der Inhaber:
 * "real design elements that show off what DEEV stands for, we want to
 * impress potential clients").
 *
 * Fuenf Kacheln, jede mit einem gezeichneten Beleg statt eines Symbols:
 *   - Entwurf und Code aus einer Hand: ein Entwurf, ueber den sich die
 *     Code-Ebene schiebt, die ihn baut (die Trennlinie wandert ab 768px langsam hin
 *     und her)
 *   - In den Sprachen Ihrer Kunden: Willkommen auf Luxemburgisch,
 *     Franzoesisch, Deutsch und Englisch, jeweils mit lang-Attribut
 *   - Auf jedem Bildschirm: dieselbe Seite in drei Breiten
 *   - Messbar ab dem ersten Tag: die Ereignisse, die wir messen
 *   - Aus Luxemburg: das Label "Made in Luxembourg"
 *
 * Jede Aussage wiederholt, was der Ablauf (04) und die Leistungsseiten schon
 * versprechen; keine Zahlen, keine Ergebnisse fremder Projekte.
 */
export default function HomePrinciples() {
  const t = useT();
  const p = t.web.principles;

  return (
    <section id="principles" aria-labelledby="principles-title" style={{ paddingBlock: "var(--section-pad)" }}>
      <div className="mx-auto" style={wrap}>
        <Eyebrow n="02">{p.eyebrow}</Eyebrow>
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mt-6">
          <h2 id="principles-title" className="display text-[var(--text-hi)] m-0" style={{ ...h2Style, maxWidth: "22ch", ...({ textWrap: "wrap" } as CSSProperties) }}>
            <Outlined text={p.title} />
          </h2>
          <p className="text-[var(--text-mid)] m-0" style={{ fontSize: "var(--t-body)", lineHeight: 1.6, maxWidth: "40ch" }}>
            {p.lead}
          </p>
        </div>

        <ul className="m-0 p-0 list-none grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 lg:gap-5 mt-10 lg:mt-14">
          {/* Entwurf und Code: die grosse, dunkle Kachel */}
          <li
            data-surface="dark"
            className="dark pr-card pr-card--dark md:col-span-2 lg:col-span-4 flex flex-col"
          >
            <CraftVisual design={p.craft.design} code={p.craft.code} cta={t.web.hero.primary} />
            <CardText title={p.craft.title} copy={p.craft.copy} />
          </li>

          {/* Sprachen */}
          <li className="pr-card lg:col-span-2 flex flex-col">
            <ul className="pr-langs m-0 p-0 list-none" aria-label={p.lang.listLabel}>
              {GREETINGS.map((g) => (
                <li key={g.code} className="pr-lang">
                  <span lang={g.lang} className="display">{g.word}</span>
                  <span className="eyebrow-mono" aria-hidden="true">{g.code}</span>
                </li>
              ))}
            </ul>
            <CardText title={p.lang.title} copy={p.lang.copy} />
          </li>

          {/* Bildschirme */}
          <li className="pr-card lg:col-span-2 flex flex-col">
            <DevicesVisual />
            <CardText title={p.devices.title} copy={p.devices.copy} />
          </li>

          {/* Messung */}
          <li className="pr-card lg:col-span-2 flex flex-col">
            <ul className="pr-events m-0 p-0 list-none" aria-label={p.measure.listLabel}>
              {p.measure.events.map((e) => (
                <li key={e}>
                  <span className="pr-event-dot" aria-hidden="true">
                    <Check className="w-3 h-3" strokeWidth={2.5} />
                  </span>
                  <span>{e}</span>
                </li>
              ))}
            </ul>
            <CardText title={p.measure.title} copy={p.measure.copy} />
          </li>

          {/* Luxemburg */}
          <li className="pr-card md:col-span-2 lg:col-span-2 flex flex-col">
            <div className="pr-visual flex items-center justify-center">
              <MadeInLuxembourg decorative className="h-[118px] w-[150px] text-[var(--text-hi)]" />
            </div>
            <CardText title={p.local.title} copy={p.local.copy} />
          </li>
        </ul>
      </div>
    </section>
  );
}

const GREETINGS = [
  { word: "Wëllkomm", code: "LB", lang: "lb" },
  { word: "Bienvenue", code: "FR", lang: "fr" },
  { word: "Willkommen", code: "DE", lang: "de" },
  { word: "Welcome", code: "EN", lang: "en" },
] as const;

function CardText({ title, copy }: { title: string; copy: string }) {
  return (
    <div className="mt-auto pt-6">
      <h3 className="display text-[var(--text-hi)] m-0" style={{ fontSize: "clamp(1.25rem, 1rem + 0.6vw, 1.625rem)", lineHeight: 1.15, letterSpacing: "-0.02em" }}>
        {title}
      </h3>
      <p className="text-[var(--text-mid)] mt-3 mb-0" style={{ fontSize: "var(--t-small)", lineHeight: 1.6, maxWidth: "46ch" }}>
        {copy}
      </p>
    </div>
  );
}

/**
 * Links der Entwurf, rechts der Code, der ihn baut; eine Trennlinie mit
 * Griff dazwischen. Reine Zeichnung (aria-hidden): der Text der Kachel sagt
 * dasselbe in Worten.
 */
function CraftVisual({ design, code, cta }: { design: string; code: string; cta: string }) {
  return (
    <div className="pr-craft relative overflow-hidden" aria-hidden="true">
      {/* Entwurf */}
      <div className="pr-craft-design absolute inset-0 p-6 sm:p-8">
        <span className="pr-craft-label">{design}</span>
        <div className="mt-8 grid grid-cols-[1.2fr_1fr] gap-6 items-center h-[calc(100%-56px)]">
          <div>
            <span className="block h-3.5 w-[90%] rounded-full bg-white/85" />
            <span className="block h-3.5 w-[70%] rounded-full bg-white/85 mt-2.5" />
            <span className="block h-2 w-[85%] rounded-full bg-white/25 mt-5" />
            <span className="block h-2 w-[60%] rounded-full bg-white/25 mt-2" />
            <span className="relative inline-flex items-center mt-6 h-8 px-4 rounded-full bg-[#2563f6] text-white text-[11px] font-semibold">
              {cta}
              <span className="absolute -inset-[5px] rounded-full border border-[#3ce7fc]" />
              <span className="absolute -top-[22px] left-0 px-1.5 h-4 inline-flex items-center rounded bg-[#3ce7fc] text-[#0b1530] eyebrow-mono" style={{ fontSize: 9 }}>
                48 px
              </span>
            </span>
          </div>
          <div className="aspect-[4/3] rounded-xl bg-gradient-to-br from-[#2563f6]/50 to-[#3ce7fc]/30 border border-white/10" />
        </div>
      </div>
      {/* Code, der denselben Abschnitt baut */}
      <div className="pr-craft-code absolute inset-y-0 right-0 p-6 sm:p-8">
        <span className="pr-craft-label">{code}</span>
        <pre className="pr-code m-0 mt-8 whitespace-pre text-[11px] sm:text-[13px] leading-[1.75] text-[#c9d3e6]">
          <span className="text-[#6cb8ff]">{"<section"}</span> <span className="text-[#3ce7fc]">class</span>=<span className="text-[#a5f3c4]">"hero"</span><span className="text-[#6cb8ff]">{">"}</span>{"\n"}
          {"  "}<span className="text-[#6cb8ff]">{"<h1>"}</span>{"{headline}"}<span className="text-[#6cb8ff]">{"</h1>"}</span>{"\n"}
          {"  "}<span className="text-[#6cb8ff]">{"<p"}</span> <span className="text-[#3ce7fc]">class</span>=<span className="text-[#a5f3c4]">"lead"</span><span className="text-[#6cb8ff]">{">"}</span>{"{lead}"}<span className="text-[#6cb8ff]">{"</p>"}</span>{"\n"}
          {"  "}<span className="text-[#6cb8ff]">{"<a"}</span> <span className="text-[#3ce7fc]">class</span>=<span className="text-[#a5f3c4]">"btn"</span> <span className="text-[#3ce7fc]">href</span>=<span className="text-[#a5f3c4]">"/contact"</span><span className="text-[#6cb8ff]">{">"}</span>{"\n"}
          {"    "}{cta}{"\n"}
          {"  "}<span className="text-[#6cb8ff]">{"</a>"}</span>{"\n"}
          <span className="text-[#6cb8ff]">{"</section>"}</span>
        </pre>
      </div>
      {/* Die Trennlinie mit Griff */}
      <span className="pr-craft-split">
        <span />
      </span>
    </div>
  );
}

/** Dieselbe Seite in drei Breiten: 1440, 768 und 390 Pixel. */
function DevicesVisual() {
  const page = (x: number, y: number, w: number, h: number, key: string) => (
    <g key={key}>
      <rect x={x} y={y} width={w} height={h} rx={w > 60 ? 7 : 9} fill="var(--surface-1)" stroke="var(--line-strong)" />
      <rect x={x + w * 0.1} y={y + h * 0.14} width={w * 0.55} height={Math.max(4, h * 0.06)} rx={2} fill="var(--text-hi)" />
      <rect x={x + w * 0.1} y={y + h * 0.25} width={w * 0.4} height={Math.max(4, h * 0.06)} rx={2} fill="var(--text-hi)" />
      <rect x={x + w * 0.1} y={y + h * 0.38} width={w * 0.7} height={3} rx={1.5} fill="var(--line-strong)" />
      <rect x={x + w * 0.1} y={y + h * 0.44} width={w * 0.5} height={3} rx={1.5} fill="var(--line-strong)" />
      <rect x={x + w * 0.1} y={y + h * 0.56} width={Math.max(26, w * 0.3)} height={Math.max(8, h * 0.08)} rx={Math.max(4, h * 0.04)} fill="#2563f6" />
    </g>
  );
  return (
    <div className="pr-visual" aria-hidden="true">
      <svg viewBox="0 0 300 170" className="w-full h-full" fill="none">
        {page(4, 18, 196, 124, "d")}
        {page(170, 40, 86, 112, "t")}
        {page(240, 70, 50, 92, "m")}
        <g className="eyebrow-mono" fontSize="9" fill="var(--text-mid)">
          <text x="4" y="10">1440</text>
          <text x="170" y="32">768</text>
          <text x="240" y="62">390</text>
        </g>
      </svg>
    </div>
  );
}
