import { useState, useEffect, useRef, lazy, Suspense, Fragment, type ReactNode } from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import { LOCALES, DEFAULT_LOCALE } from "../lib/i18n";
import { WORK_CATEGORIES } from "../lib/workCategories";

// Critical above-the-fold — eager loaded
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import RouteMeta from "./components/RouteMeta";
// Eager: as a lazy route its Suspense fallback was a 200px spinner between the
// navbar and the footer, so every case study shifted its layout by 0.52 the
// moment the real page arrived. 1.7KB gzipped is cheaper than that.
import WorkCase from "./components/WorkCase";
const WorkIndex         = lazy(() => import("./components/WorkIndex"));
const ServicesIndex     = lazy(() => import("./components/ServicesIndex"));
const GrantPage         = lazy(() => import("./components/GrantPage"));
const WorkshopsPage     = lazy(() => import("./components/WorkshopsPage"));
const AboutPage         = lazy(() => import("./components/AboutPage"));
const ServiceDetail     = lazy(() => import("./components/ServiceDetail"));
const ProjectPage       = lazy(() => import("./components/ProjectPage"));
const HomeClients       = lazy(() => import("./components/HomeClients"));
const HomeProjects      = lazy(() => import("./components/HomeWebsite").then((m) => ({ default: m.HomeProjects })));
const HomeProcess       = lazy(() => import("./components/HomeWebsite").then((m) => ({ default: m.HomeProcess })));
const HomeBudget        = lazy(() => import("./components/HomeWebsite").then((m) => ({ default: m.HomeBudget })));
const HomeContact       = lazy(() => import("./components/HomeWebsite").then((m) => ({ default: m.HomeContact })));
const HomePrinciples    = lazy(() => import("./components/HomePrinciples"));
const HomeMore          = lazy(() => import("./components/HomeWebsite").then((m) => ({ default: m.HomeMore })));
const HomeSecurity      = lazy(() => import("./components/HomeSecurity"));
import { initAnalytics } from "../lib/analytics";
import { initSmoothScroll } from "../lib/smoothScroll";
import ScrollReset from "./components/ScrollReset";
import OrbField from "./components/OrbField";
import SectionTicks from "./components/SectionTicks";
import SkipLink, { MainAnchor, RouteAnnouncer } from "./components/SkipLink";
import { MotionConfig } from "motion/react";
import { useMotionPaused } from "../lib/motionPref";
import { loadKlarAccess } from "../lib/klarAccess";
import { initPointerFx } from "../lib/pointerFx";

// Below-the-fold — lazy loaded for faster initial paint
const NewsIndex         = lazy(() => import("./components/NewsIndex"));
const NewsArticle       = lazy(() => import("./components/NewsArticle"));
const Legal             = lazy(() => import("./components/Legal"));
const Contact           = lazy(() => import("./components/Contact"));
const NotFound          = lazy(() => import("./components/NotFound"));
// The floating WhatsApp button. Lazy: it does not appear until the visitor
// has scrolled past the first screen, so it never competes for the load.
const WhatsAppButton    = lazy(() => import("./components/WhatsAppButton"));
// On a phone the WhatsApp button gives way to a contact bar along the bottom:
// call, WhatsApp, free intro call.
const MobileActionBar   = lazy(() => import("./components/MobileActionBar"));
// Lazy since 19 Dec 2026: the banner appears after a pause anyway, and its
// 26 KB no longer compete with the first paint on a phone.
const CookieBanner      = lazy(() => import("./components/CookieBanner"));

// Minimal section skeleton while lazy chunks load
function SectionSkeleton() {
  return (
    <div className="w-full py-24 flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-[#2563F6]/30 border-t-[#2563F6] rounded-[2px] animate-spin" />
    </div>
  );
}

function HomePage({ theme, toggleTheme }: ThemeProps) {
  return (
    <div className="min-h-screen overflow-x-clip">
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <MainAnchor />

      {/* Seit dem 25.11.2026 eine Startseite fuer Website-Projekte, das
          wichtigste Geschaeft: der Hero mit einem echten Kundenprojekt und
          der Anfrage, drei Kundenprojekte (01) mit den Logos darunter, der
          Ablauf (02), die Budgetorientierung (03), der persoenliche Kontakt
          mit Sven und Fabio samt kurzer Anfrage (04), die weiteren
          Leistungen als Wegweiser (05). KI-Film, Workshops, Cybersecurity,
          Foerderzahlen und Videos haben ihre eigenen Seiten. */}
      <main>
        <Hero />

        <Suspense fallback={<SectionSkeleton />}>
          <HomeProjects />
          <HomeClients />
          {/* Seit dem 06.12.2026: was eine DEEV-Website ausmacht (02). */}
          <HomePrinciples />
          {/* Seit dem 26.11.2026 direkt nach den Referenzen: Websites zuerst,
              aber sofort sichtbar, dass DEEV mehr anbietet. */}
          <HomeMore />
          <HomeProcess />
          <HomeBudget />
          <HomeContact />
        </Suspense>
      </main>
      <SectionTicks />

      <Footer />
    </div>
  );
}

export interface ThemeProps {
  theme: "light" | "dark";
  toggleTheme: () => void;
}

export default function App() {


  // Google Analytics — only after the cookie banner is accepted
  useEffect(() => initAnalytics(), []);

  // Weighted wheel scrolling. Pointer devices only, never under
  // prefers-reduced-motion; the module decides and returns a no-op teardown
  // when it declines to run.
  useEffect(() => initSmoothScroll(), []);

  // Klar Access (accessibility menu), once, after hydration. lib/klarAccess.ts
  useEffect(() => loadKlarAccess(), []);

  // Pointer light on cards, the leaning main button and the portfolio tilt
  // (design.css). Mouse and pen only, off whenever motion is reduced.
  useEffect(() => initPointerFx(), []);


  // Since 7 Dec 2026 the theme follows the device (prefers-color-scheme),
  // live, unless the visitor picked one with the toggle: that choice is
  // stored under "theme-choice", and only then. index.html applies the same
  // rule before paint; change both.
  // Starts as the prerendered markup has it (light), so hydration matches;
  // the effect below settles it straight away (the page colour itself is
  // already right, index.html set it before paint).
  const [theme, setTheme] = useState<"light" | "dark">("light");

  // localStorage throws outright in Safari with cookies blocked and inside
  // sandboxed embeds; an unguarded read here would blank the page on mount.
  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem("theme-choice");
      localStorage.removeItem("theme");
    } catch {
      /* no stored choice */
    }
    if (saved === "dark" || saved === "light") {
      setTheme(saved);
      return;
    }
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () => setTheme(mq.matches ? "dark" : "light");
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  // Skip the first run: the class index.html set before paint is already
  // right, and "light" here is only the hydration default.
  const themeApplied = useRef(false);
  useEffect(() => {
    if (!themeApplied.current) {
      themeApplied.current = true;
      return;
    }
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#121319" : "#f6f7fb");
  }, [theme]);

  const toggleTheme = () =>
    setTheme((p) => {
      const next = p === "dark" ? "light" : "dark";
      try {
        localStorage.setItem("theme-choice", next);
      } catch {
        /* the preference just will not persist */
      }
      return next;
    });

  return (
    <BrowserRouter>
      <SiteTree theme={theme} toggleTheme={toggleTheme} />
    </BrowserRouter>
  );
}

/**
 * Everything inside the router.
 *
 * Split out so the prerender can render the same tree under StaticRouter and
 * write real HTML into each document. There is exactly one page definition;
 * the server and the browser cannot drift.
 */
export function SiteTree({ theme, toggleTheme }: ThemeProps) {
  // "Pause motion", from the site's switch or from Klar Access, also reaches
  // motion components that do not ask for it themselves (WCAG 2.2.2).
  const motionPaused = useMotionPaused();
  return (
    <MotionConfig reducedMotion={motionPaused ? "always" : "user"}>
      <SkipLink />
      <RouteAnnouncer />
      <OrbField />
      <ScrollReset />
      <RouteMeta />
      <Routes>
        {/* English at the root, then the same tree again under /fr and /de.
            One route table rendered three times: a page can never exist in
            one language and be missing in another, and the language is a
            property of the URL rather than of some state a reload would
            lose. src/lib/i18n.ts is where the prefixes are defined. */}
        {sitePages(theme, toggleTheme)}
        {LOCALES.filter((l) => l !== DEFAULT_LOCALE).map((locale) => (
          <Route key={locale} path={locale}>
            {sitePages(theme, toggleTheme)}
          </Route>
        ))}
      </Routes>
      <Suspense fallback={null}>
        <CookieBanner />
        <WhatsAppButton />
        <MobileActionBar />
      </Suspense>
      {/* Room under the footer on phones, so the contact bar never covers
          the last links. */}
      <div aria-hidden="true" className="md:hidden h-[84px]" />
    </MotionConfig>
  );
}

/** The site's pages, as routes relative to whatever language prefix wraps them. */
function sitePages(theme: "light" | "dark", toggleTheme: () => void) {
  const chrome = (children: ReactNode) => (
    <>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <MainAnchor />
      {children}
      <Footer />
    </>
  );
  return (
    <Fragment>
      <Route index element={<HomePage theme={theme} toggleTheme={toggleTheme} />} />
      <Route path="legal" element={chrome(<Suspense fallback={<SectionSkeleton />}><Legal /></Suspense>)} />
      {/* Services, Work and Blog each own a URL, because each is a real
          destination in the navigation and not only a panel that opens. */}
      <Route path="services" element={chrome(<Suspense fallback={<SectionSkeleton />}><ServicesIndex /></Suspense>)} />
      {/* The funding page. Most Luxembourg enquiries start with the grant,
          so it gets a URL of its own to advertise and to be found by. */}
      {/* Der Rechner als eigene Seite. Die Startseite zeigt nur noch
          einen Budget-Teaser, der hierher fuehrt. */}
      {/* Ein Leistungsweg, eine Seite. Unterschiedliche Leistungen brauchen
          unterschiedliche Argumente; ein Anker kann ausserdem nicht ranken. */}
      {([["websites", "websites"], ["ai-automation", "ai"], ["custom-software", "software"], ["marketing", "marketing"]] as const).map(
        ([slug, key]) => (
          <Route
            key={slug}
            path={`services/${slug}`}
            element={chrome(
              <Suspense fallback={<SectionSkeleton />}>
                <ServiceDetail service={key} />
              </Suspense>,
            )}
          />
        ),
      )}
      <Route path="project" element={chrome(<Suspense fallback={<SectionSkeleton />}><ProjectPage /></Suspense>)} />
      <Route path="sme-packages" element={chrome(<Suspense fallback={<SectionSkeleton />}><GrantPage /></Suspense>)} />
      {/* Workshops und Beratung: der Einstieg in die meisten Projekte, mit
          eigener Adresse fuer Anzeigen, Beitraege und die Suche. */}
      <Route path="workshops" element={chrome(<Suspense fallback={<SectionSkeleton />}><WorkshopsPage /></Suspense>)} />
      {/* Cybersecurity und NIS2: stand bis zum 25.11.2026 nur auf der
          Startseite (#cybersecurity) und hat jetzt eine eigene Adresse. */}
      <Route path="services/cybersecurity" element={chrome(<main className="pt-[68px]"><Suspense fallback={<SectionSkeleton />}><HomeSecurity standalone /></Suspense></main>)} />
      {/* Wer wir sind: das Team und wie wir arbeiten. */}
      <Route path="about" element={chrome(<Suspense fallback={<SectionSkeleton />}><AboutPage /></Suspense>)} />
      <Route path="work" element={chrome(<Suspense fallback={<SectionSkeleton />}><WorkIndex /></Suspense>)} />
      {/* Each portfolio category is its own page, so it can be linked to,
          shared and indexed. Declared before work/:slug: a static segment
          outranks a dynamic one, and no project slug collides with these. */}
      {WORK_CATEGORIES.filter((c) => c.slug).map((c) => (
        <Route
          key={c.slug}
          path={`work/${c.slug}`}
          element={chrome(
            <Suspense fallback={<SectionSkeleton />}>
              <WorkIndex categorySlug={c.slug} />
            </Suspense>,
          )}
        />
      ))}
      <Route path="work/:slug" element={chrome(<WorkCase />)} />
      <Route path="blog" element={chrome(<Suspense fallback={<SectionSkeleton />}><NewsIndex /></Suspense>)} />
      {/* Eager would be better for CLS, but an article is 8KB of prose and the
          index is the common entry point, so the fallback is never the first
          thing a visitor sees here. */}
      <Route path="blog/:slug" element={chrome(<Suspense fallback={<SectionSkeleton />}><NewsArticle /></Suspense>)} />
      <Route path="contact" element={chrome(<Suspense fallback={<SectionSkeleton />}><Contact /></Suspense>)} />
      {/* Anything else. The server answers these with 404.html at a real 404
          status; this is what that document hydrates into. */}
      <Route path="*" element={chrome(<Suspense fallback={<SectionSkeleton />}><NotFound /></Suspense>)} />
    </Fragment>
  );
}
