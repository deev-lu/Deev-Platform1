/**
 * Website projects (since 25 Nov 2026): the homepage, the main button and
 * the website request form. Website projects are DEEV's main business, and a
 * visitor has to see that in the first five seconds.
 *
 * Every claim here repeats something the site already says or a case study
 * documents: the three project lines come from projects.data.json, the
 * process repeats what the services pages promise (free first call, design
 * and build in house, measurement built in, errors within the agreed scope
 * fixed after launch). The owner confirms the process wording before launch.
 */
export const web = {
  hero: {
    eyebrow: "Web design from Luxembourg",
    title: "A website that turns visitors [[into customers.]]",
    lead:
      "We design multilingual company websites and online shops, so your customers quickly find what they are looking for and can enquire, book or buy right away.",
    primary: "Request a project",
    secondary: "See our projects",
    previewLabel: "Client project",
    previewCta: "Read the case study",
    proof: {
      label: "DEEV at a glance",
      reviews: (n: number) => `${n} Google reviews`,
      /** The owner's figure (18 Dec 2026), not a count of the portfolio. */
      projectsCount: "+20",
      projects: "client projects delivered",
      languages: "EN · FR · DE · LU",
      languagesNote: "websites in your customers' languages",
    },
    stage: { desktop: "Desktop", mobile: "Mobile", live: "Listings live from Apimo", lang: "Multilingual, on every device" },
  },

  projects: {
    eyebrow: "Projects",
    title: "Three websites. ((Live)) and in use.",
    lead: "Every case study shows what we actually delivered.",
    /** One sentence per project: what it does for the client. Keyed by slug. */
    items: {
      "bureau-immobilier-feltes":
        "Listings are maintained in Apimo. New and updated properties appear on the multilingual website automatically.",
      "fachinstitut-tierheilkunde":
        "Prospective students find the course, start date and location on one page, and can register right there.",
      "vino-amore": "Brand identity and online shop from one team. This is the shop itself.",
    } as Record<string, string>,
    caseCta: "Read the case study",
    all: "See all projects",
  },

  principles: {
    eyebrow: "What we stand for",
    title: "What makes a DEEV ((website.))",
    lead: "Five things every website project of ours comes with.",
    craft: {
      title: "Design and code from one team",
      copy: "Whoever designs your website also builds it. What you approved in the design is what goes live, with no hand-over to a third party.",
      design: "Design",
      code: "Code",
    },
    lang: {
      title: "In your customers' languages",
      copy: "Multilingual from the start, the way Luxembourg speaks.",
      listLabel: "Welcome in four languages",
    },
    devices: {
      title: "On every screen",
      copy: "Designed for phones and large screens, and checked by you on both before it goes live.",
    },
    measure: {
      title: "Measurable from day one",
      copy: "Measurement is in place at launch. You see which pages bring enquiries.",
      listLabel: "Examples of measured events",
      events: ["Form started", "Enquiry sent", "Phone number tapped"],
    },
    local: {
      title: "From Luxembourg",
      copy: "With the certified “Made in Luxembourg” label. You talk to the founders directly.",
    },
  },

  process: {
    eyebrow: "How it works",
    title: "From the first call to ((launch.))",
    steps: [
      {
        title: "Free first call",
        copy: "You talk to Sven or Fabio about your business and your goals, and receive an offer with scope, price and timeline.",
      },
      {
        title: "Concept and design",
        copy: "You see the design of your key pages before anything is built, and your feedback goes into it.",
      },
      {
        title: "Build and review",
        copy: "We build the site in your languages and for phones; you check it on a test address and approve it before it goes live.",
      },
      {
        title: "Launch and after",
        copy: "Your website goes live with measurement in place, and we remain your contact afterwards, fixing any errors within the agreed scope.",
      },
    ],
  },

  budget: {
    eyebrow: "Budget",
    title: "Your price range in ((one minute.))",
    lead: "No email address needed. The regular project price first, a possible grant shown separately below.",
    cta: "What will my website cost?",
  },

  contact: {
    eyebrow: "Contact",
    title: "Straight to ((Sven and Fabio.))",
    lead: "No sales layer: whoever plans your website also builds it.",
    call: "Rather call?",
    formTitle: "Your project",
  },

  more: {
    eyebrow: "More services",
    title: "Not only ((websites.))",
    lead: "Software, AI, workshops, marketing and cybersecurity, from the same team.",
    items: {
      software: { title: "Custom software", line: "Web apps, portals and internal systems" },
      ai: { title: "AI solutions", line: "Agents and assistants that work on your data" },
      workshops: { title: "Workshops and consulting", line: "Where software and AI really pay off" },
      marketing: { title: "Marketing", line: "Ads, SEO and the measurement behind them" },
      security: { title: "Cybersecurity and NIS2", line: "Awareness training for teams and management" },
    },
  },

  /** The website request form: /contact?interest=website and the homepage. */
  /** The website FAQ on /services/websites (since 7 Dec 2026, for search and
   *  AI answers). Every answer repeats a fact the site already states: the
   *  calculator, the SME package terms, the process, the case studies. */
  faq: {
    eyebrow: "Common questions",
    title: "Questions about your new website",
    items: [
      { q: "What does a website from DEEV cost?", a: "It depends on the scope: how many pages and languages, whether an online shop is part of it, and whether the website connects to other systems. Our price calculator shows you an indicative range in one minute, without an email address. You get an offer with scope, price and timeline after the free first call." },
      { q: "Can a new website be funded?", a: "Luxembourg SMEs can use the SME Digital Package: the state reimburses 70% of eligible costs on a project of EUR 3,000 to 25,000 net, so at most EUR 17,500 per package. Eligibility is decided by the pre-analysis, and work that starts before approval is not covered." },
      { q: "Do you build multilingual websites?", a: "Yes, multilingual from the start, in your customers' languages, for example German, French and English. The Bureau Immobilier Feltes website, for instance, is multilingual, including its translated property pages." },
      { q: "Do you also build online shops?", a: "Yes. For example the wine shop of Vino Amore and the candle shop of Loredana Candles, both on Shopify." },
      { q: "Which systems do you work with?", a: "Whichever fits the project: Framer, Webflow and Wix Studio for company websites, Shopify for online shops, Umbraco or custom code when it needs more. Every case study says what it was built with." },
      { q: "Can I edit the content myself later?", a: "Yes, if you want to: you then maintain texts, images and offers yourself, without calling an agency. On the Bureau Immobilier Feltes website, the properties even come in from Apimo automatically." },
      { q: "How does a website project run?", a: "In four steps: a free first call with an offer; concept and design of your key pages before anything is built; the build in your languages and for phones, which you check on a test address and approve; then the launch with measurement in place." },
      { q: "Who will I work with?", a: "Directly with Sven Kettel and Fabio Falchero, the founders of DEEV. Whoever plans your website also builds it: design and development stay in house." },
      { q: "What happens after the launch?", a: "We remain your contact. We fix errors within the agreed scope; later changes are covered by maintenance or billed by effort." },
      { q: "Will my website be found on Google?", a: "We build it so search engines can read it: a clear structure, a title and description of its own for every page, and fast loading on phones. Ongoing SEO and advertising are available on top. The Vino Amore online shop, for example, is well visible in organic search." },
      { q: "Do you only work in Luxembourg?", a: "We are based in Clemency, Luxembourg, and most of our clients are Luxembourg companies. We also work beyond it, for example for a training institute in Germany." },
    ],
  },

  form: {
    pageTitle: "Tell us about",
    pageAccent: "your project.",
    pageLead: "Tell us in a few words what you have in mind. That is enough for a first answer.",
    need: "What should your new website do?",
    needPlaceholder: "We want to renew our current website and get more appointment requests.",
    callback: "Please call me back",
    phone: "Phone number",
    more: "Add company and current website (optional)",
    company: "Company",
    currentSite: "Current website",
    submit: "Request a project",
    reply: "We reply personally, usually within one working day.",
    reference: "Your enquiry refers to",
    configuration: "Your configuration is attached",
    similar: "Request a similar project",
  },
};
