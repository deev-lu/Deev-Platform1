import type { web as En } from "../en/web";

export const web: typeof En = {
  hero: {
    eyebrow: "Webdesign aus Luxemburg",
    title: "Eine Website, die aus Besuchern [[Kunden macht.]]",
    lead:
      "Wir gestalten mehrsprachige Firmenwebsites und Onlineshops. Damit Ihre Kunden schnell finden, was sie suchen, und direkt anfragen, buchen oder kaufen können.",
    primary: "Projekt anfragen",
    secondary: "Projekte ansehen",
    previewLabel: "Kundenprojekt",
    previewCta: "Fallstudie ansehen",
    proof: {
      label: "DEEV auf einen Blick",
      reviews: (n: number) => `${n} Google-Bewertungen`,
      /** The owner's figure (18 Dec 2026), not a count of the portfolio. */
      projectsCount: "+20",
      projects: "Kundenprojekte umgesetzt",
      languages: "DE · FR · EN · LU",
      languagesNote: "Websites in den Sprachen Ihrer Kunden",
    },
    stage: { desktop: "Desktop", mobile: "Mobil", live: "Objekte live aus Apimo", lang: "Mehrsprachig, auf jedem Gerät" },
  },

  projects: {
    eyebrow: "Projekte",
    title: "Drei Websites. ((Live)) im Einsatz.",
    lead: "Jede Fallstudie zeigt, was wir tatsächlich geliefert haben.",
    items: {
      "bureau-immobilier-feltes":
        "Immobilien werden in Apimo gepflegt. Neue und geänderte Angebote erscheinen automatisch auf der mehrsprachigen Website.",
      "fachinstitut-tierheilkunde":
        "Interessenten finden Kurs, Starttermin und Standort auf einer Seite und können sich dort direkt anmelden.",
      "vino-amore": "Markenauftritt und Onlineshop aus einer Hand. Das hier ist der Shop selbst.",
    },
    caseCta: "Fallstudie ansehen",
    all: "Alle Projekte ansehen",
  },

  principles: {
    eyebrow: "Unser Anspruch",
    title: "Was eine DEEV-Website ((ausmacht.))",
    lead: "Fünf Dinge, die jedes Website-Projekt von uns mitbringt.",
    craft: {
      title: "Entwurf und Code aus einer Hand",
      copy: "Wer Ihre Website entwirft, programmiert sie auch. So geht online, was Sie im Entwurf freigegeben haben, ohne Übergabe an Dritte.",
      design: "Entwurf",
      code: "Code",
    },
    lang: {
      title: "In den Sprachen Ihrer Kunden",
      copy: "Mehrsprachig von Anfang an, so wie man in Luxemburg spricht.",
      listLabel: "Willkommen in vier Sprachen",
    },
    devices: {
      title: "Auf jedem Bildschirm",
      copy: "Entworfen für Telefon und großen Bildschirm, und von Ihnen auf beiden geprüft, bevor sie live geht.",
    },
    measure: {
      title: "Messbar ab dem ersten Tag",
      copy: "Die Messung ist zum Launch eingerichtet. Sie sehen, welche Seiten Anfragen bringen.",
      listLabel: "Beispiele für gemessene Ereignisse",
      events: ["Formular begonnen", "Anfrage gesendet", "Telefonnummer angetippt"],
    },
    local: {
      title: "Aus Luxemburg",
      copy: "Mit dem zertifizierten Label „Made in Luxembourg“. Sie sprechen direkt mit den Gründern.",
    },
  },

  process: {
    eyebrow: "Ablauf",
    title: "Vom Erstgespräch bis zum ((Launch.))",
    steps: [
      {
        title: "Kostenloses Erstgespräch",
        copy: "Sie sprechen mit Sven oder Fabio über Ihr Unternehmen und Ihre Ziele und erhalten ein Angebot mit Umfang, Preis und Zeitplan.",
      },
      {
        title: "Konzept und Entwurf",
        copy: "Sie sehen den Entwurf Ihrer wichtigsten Seiten, bevor programmiert wird, und Ihr Feedback fließt direkt ein.",
      },
      {
        title: "Umsetzung und Prüfung",
        copy: "Wir bauen die Website in Ihren Sprachen und für das Smartphone; Sie prüfen sie unter einer Testadresse und geben sie vor dem Launch frei.",
      },
      {
        title: "Launch und danach",
        copy: "Ihre Website geht mit eingerichteter Messung live, und wir bleiben Ihr Ansprechpartner: Fehler im vereinbarten Umfang beheben wir.",
      },
    ],
  },

  budget: {
    eyebrow: "Budget",
    title: "Ihre Preisspanne in ((einer Minute.))",
    lead: "Ohne E-Mail-Adresse. Erst der reguläre Projektpreis, eine mögliche Förderung getrennt darunter.",
    cta: "Was kostet meine Website?",
  },

  contact: {
    eyebrow: "Kontakt",
    title: "Direkt mit ((Sven und Fabio.))",
    lead: "Keine Vertriebsschicht: Wer Ihre Website plant, baut sie auch.",
    call: "Lieber anrufen?",
    formTitle: "Ihr Projekt",
  },

  more: {
    eyebrow: "Weitere Leistungen",
    title: "Nicht nur ((Websites.))",
    lead: "Software, KI, Workshops, Marketing und Cybersecurity, vom selben Team.",
    items: {
      software: { title: "Individualsoftware", line: "Webanwendungen, Portale, interne Systeme" },
      ai: { title: "KI-Lösungen", line: "Agenten und Assistenten für Ihre Daten" },
      workshops: { title: "Workshops und Beratung", line: "Wo sich Software und KI wirklich rechnen" },
      marketing: { title: "Marketing", line: "Ads, SEO und die Messung dahinter" },
      security: { title: "Cybersecurity und NIS2", line: "Awareness-Schulung für Teams und Leitung" },
    },
  },

  /** The website FAQ on /services/websites (since 7 Dec 2026, for search and
   *  AI answers). Every answer repeats a fact the site already states: the
   *  calculator, the SME package terms, the process, the case studies. */
  faq: {
    eyebrow: "Häufige Fragen",
    title: "Fragen zu Ihrer neuen Website",
    items: [
      { q: "Was kostet eine Website bei DEEV?", a: "Das hängt vom Umfang ab: wie viele Seiten und Sprachen, ob ein Onlineshop dazugehört und ob die Website mit anderen Systemen verbunden wird. Unser Preisrechner zeigt Ihnen in einer Minute eine unverbindliche Spanne, ohne E-Mail-Adresse. Ein Angebot mit Umfang, Preis und Zeitplan erhalten Sie nach dem kostenlosen Erstgespräch." },
      { q: "Kann eine neue Website gefördert werden?", a: "Luxemburger KMU können das SME Package Digital nutzen: Der Staat erstattet 70 % der förderfähigen Kosten bei einem Projekt von 3.000 bis 25.000 € netto, also höchstens 17.500 € pro Package. Über die Förderfähigkeit entscheidet die Voranalyse, und Arbeit, die vor der Bewilligung beginnt, ist nicht gedeckt." },
      { q: "Bauen Sie mehrsprachige Websites?", a: "Ja, mehrsprachig von Anfang an, in den Sprachen Ihrer Kunden, etwa Deutsch, Französisch und Englisch. Die Website von Bureau Immobilier Feltes zum Beispiel ist mehrsprachig, einschließlich der übersetzten Objektseiten." },
      { q: "Bauen Sie auch Onlineshops?", a: "Ja. Zum Beispiel den Weinshop von Vino Amore und den Kerzenshop von Loredana Candles, beide auf Shopify." },
      { q: "Mit welchen Systemen arbeiten Sie?", a: "Mit dem, das zu Ihrem Vorhaben passt: Framer, Webflow und Wix Studio für Firmenwebsites, Shopify für Onlineshops, Umbraco oder eigener Code, wenn es mehr braucht. In jeder Fallstudie steht, womit gebaut wurde." },
      { q: "Kann ich Inhalte später selbst ändern?", a: "Ja, wenn Sie das möchten: Texte, Bilder und Angebote pflegen Sie dann selbst, ohne eine Agentur anrufen zu müssen. Bei Bureau Immobilier Feltes kommen die Immobilien sogar automatisch aus Apimo auf die Website." },
      { q: "Wie läuft ein Website-Projekt ab?", a: "In vier Schritten: ein kostenloses Erstgespräch mit Angebot; Konzept und Entwurf Ihrer wichtigsten Seiten, bevor programmiert wird; die Umsetzung in Ihren Sprachen und für das Smartphone, die Sie unter einer Testadresse prüfen und freigeben; dann der Launch mit eingerichteter Messung." },
      { q: "Mit wem arbeite ich zusammen?", a: "Direkt mit Sven Kettel und Fabio Falchero, den Gründern von DEEV. Wer Ihre Website plant, baut sie auch: Design und Entwicklung bleiben im Haus." },
      { q: "Was passiert nach dem Launch?", a: "Wir bleiben Ihr Ansprechpartner. Fehler im vereinbarten Umfang beheben wir; für spätere Änderungen gibt es Wartung oder Abrechnung nach Aufwand." },
      { q: "Wird meine Website bei Google gefunden?", a: "Wir bauen sie so, dass Suchmaschinen sie lesen können: eine klare Struktur, ein eigener Titel und eine eigene Beschreibung je Seite und schnelle Ladezeiten auf dem Smartphone. Laufende SEO und Werbung bieten wir zusätzlich an. Der Onlineshop von Vino Amore ist zum Beispiel in der organischen Suche gut sichtbar." },
      { q: "Arbeiten Sie nur in Luxemburg?", a: "Unser Sitz ist in Clemency, Luxemburg, und die meisten unserer Kunden sind Luxemburger Unternehmen. Wir arbeiten aber auch darüber hinaus, zum Beispiel für ein Ausbildungsinstitut in Deutschland." },
    ],
  },

  form: {
    pageTitle: "Erzählen Sie uns von",
    pageAccent: "Ihrem Projekt.",
    pageLead: "Beschreiben Sie in ein paar Worten, was Sie vorhaben. Das genügt für eine erste Antwort.",
    need: "Was soll Ihre neue Website können?",
    needPlaceholder: "Wir möchten unsere bestehende Website erneuern und mehr Terminanfragen erhalten.",
    callback: "Bitte rufen Sie mich zurück",
    phone: "Telefonnummer",
    more: "Unternehmen und aktuelle Website angeben (optional)",
    company: "Unternehmen",
    currentSite: "Aktuelle Website",
    submit: "Projekt anfragen",
    reply: "Wir antworten persönlich, meist innerhalb eines Werktags.",
    reference: "Ihre Anfrage bezieht sich auf",
    configuration: "Ihre Konfiguration wird mitgeschickt",
    similar: "Ähnliches Projekt anfragen",
  },
};
