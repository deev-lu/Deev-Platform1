import type { web as En } from "../en/web";

export const web: typeof En = {
  hero: {
    eyebrow: "Création de sites web au Luxembourg",
    title: "Un site web qui transforme vos visiteurs [[en clients.]]",
    lead:
      "Nous concevons des sites web d'entreprise multilingues et des boutiques en ligne. Vos clients trouvent vite ce qu'ils cherchent et peuvent demander, réserver ou acheter directement.",
    primary: "Demander un projet",
    secondary: "Voir nos projets",
    previewLabel: "Projet client",
    previewCta: "Voir l'étude de cas",
    proof: {
      label: "DEEV en bref",
      reviews: (n: number) => `${n} avis Google`,
      /** The owner's figure (18 Dec 2026), not a count of the portfolio. */
      projectsCount: "+20",
      projects: "projets clients réalisés",
      languages: "FR · DE · EN · LU",
      languagesNote: "des sites dans les langues de vos clients",
    },
    stage: { desktop: "Bureau", mobile: "Mobile", live: "Annonces en direct d'Apimo", lang: "Multilingue, sur tous les écrans" },
  },

  projects: {
    eyebrow: "Projets",
    title: "Trois sites web. ((En ligne)) et utilisés.",
    lead: "Chaque étude de cas montre ce que nous avons réellement livré.",
    items: {
      "bureau-immobilier-feltes":
        "Les biens sont gérés dans Apimo. Les annonces nouvelles ou modifiées apparaissent automatiquement sur le site multilingue.",
      "fachinstitut-tierheilkunde":
        "Les candidats trouvent la formation, la date de début et le lieu sur une seule page, et peuvent s'y inscrire directement.",
      "vino-amore": "Identité de marque et boutique en ligne par une seule équipe. Voici la boutique elle-même.",
    },
    caseCta: "Voir l'étude de cas",
    all: "Voir tous les projets",
  },

  principles: {
    eyebrow: "Notre exigence",
    title: "Ce qui fait un site ((DEEV.))",
    lead: "Cinq choses que chacun de nos projets de site web apporte.",
    craft: {
      title: "Design et code par une seule équipe",
      copy: "Celui qui conçoit votre site le développe aussi. Ce que vous avez validé dans la maquette est ce qui est mis en ligne, sans passer par un tiers.",
      design: "Maquette",
      code: "Code",
    },
    lang: {
      title: "Dans les langues de vos clients",
      copy: "Multilingue dès le départ, comme on parle au Luxembourg.",
      listLabel: "Bienvenue en quatre langues",
    },
    devices: {
      title: "Sur tous les écrans",
      copy: "Conçu pour le mobile et le grand écran, et vérifié par vous sur les deux avant la mise en ligne.",
    },
    measure: {
      title: "Mesurable dès le premier jour",
      copy: "La mesure d'audience est en place à la mise en ligne. Vous voyez quelles pages apportent des demandes.",
      listLabel: "Exemples d'événements mesurés",
      events: ["Formulaire commencé", "Demande envoyée", "Numéro de téléphone touché"],
    },
    local: {
      title: "Du Luxembourg",
      copy: "Avec le label certifié « Made in Luxembourg ». Vous parlez directement aux fondateurs.",
    },
  },

  process: {
    eyebrow: "Déroulement",
    title: "Du premier échange à la ((mise en ligne.))",
    steps: [
      {
        title: "Premier échange gratuit",
        copy: "Vous parlez avec Sven ou Fabio de votre entreprise et de vos objectifs, puis recevez une offre avec le périmètre, le prix et le calendrier.",
      },
      {
        title: "Concept et maquette",
        copy: "Vous voyez la maquette de vos pages principales avant le développement, et vos retours y sont intégrés.",
      },
      {
        title: "Réalisation et validation",
        copy: "Nous construisons le site dans vos langues et pour le mobile ; vous le testez sur une adresse de test et le validez avant la mise en ligne.",
      },
      {
        title: "Mise en ligne et suite",
        copy: "Votre site est mis en ligne avec la mesure d'audience en place, et nous restons votre interlocuteur ensuite, en corrigeant les erreurs dans le périmètre convenu.",
      },
    ],
  },

  budget: {
    eyebrow: "Budget",
    title: "Votre fourchette de prix en ((une minute.))",
    lead: "Sans adresse e-mail. D'abord le prix normal du projet, puis une éventuelle aide, à part.",
    cta: "Combien coûte mon site web ?",
  },

  contact: {
    eyebrow: "Contact",
    title: "Directement avec ((Sven et Fabio.))",
    lead: "Pas de commerciaux : celui qui conçoit votre site web le réalise aussi.",
    call: "Vous préférez appeler ?",
    formTitle: "Votre projet",
  },

  more: {
    eyebrow: "Autres services",
    title: "Pas seulement des ((sites web.))",
    lead: "Logiciels, IA, ateliers, marketing et cybersécurité, par la même équipe.",
    items: {
      software: { title: "Logiciels sur mesure", line: "Applications web, portails, systèmes internes" },
      ai: { title: "Solutions IA", line: "Agents et assistants sur vos données" },
      workshops: { title: "Ateliers et conseil", line: "Là où logiciels et IA sont vraiment rentables" },
      marketing: { title: "Marketing", line: "Publicité, SEO et la mesure qui va avec" },
      security: { title: "Cybersécurité et NIS2", line: "Sensibilisation des équipes et de la direction" },
    },
  },

  /** The website FAQ on /services/websites (since 7 Dec 2026, for search and
   *  AI answers). Every answer repeats a fact the site already states. */
  faq: {
    eyebrow: "Questions fréquentes",
    title: "Questions sur votre nouveau site web",
    items: [
      { q: "Combien coûte un site web chez DEEV ?", a: "Cela dépend du périmètre : nombre de pages et de langues, boutique en ligne ou non, connexion à d'autres systèmes. Notre calculateur vous donne une fourchette indicative en une minute, sans adresse e-mail. Vous recevez une offre avec périmètre, prix et calendrier après le premier échange gratuit." },
      { q: "Un nouveau site web peut-il être subventionné ?", a: "Les PME luxembourgeoises peuvent utiliser le SME Package Digital : l'État rembourse 70 % des coûts éligibles pour un projet de 3 000 à 25 000 € HT, soit 17 500 € au maximum par package. L'éligibilité est décidée par la pré-analyse, et le travail commencé avant l'accord n'est pas couvert." },
      { q: "Réalisez-vous des sites multilingues ?", a: "Oui, multilingues dès le départ, dans les langues de vos clients, par exemple le français, l'allemand et l'anglais. Le site de Bureau Immobilier Feltes, par exemple, est multilingue, y compris les pages des biens traduites." },
      { q: "Réalisez-vous aussi des boutiques en ligne ?", a: "Oui. Par exemple la boutique de vins de Vino Amore et la boutique de bougies de Loredana Candles, toutes deux sur Shopify." },
      { q: "Avec quels outils travaillez-vous ?", a: "Avec celui qui convient au projet : Framer, Webflow et Wix Studio pour les sites d'entreprise, Shopify pour les boutiques en ligne, Umbraco ou du code sur mesure quand il en faut plus. Chaque étude de cas indique avec quoi le site a été construit." },
      { q: "Pourrai-je modifier le contenu moi-même ?", a: "Oui, si vous le souhaitez : vous gérez alors vous-même textes, images et offres, sans appeler une agence. Sur le site de Bureau Immobilier Feltes, les biens arrivent même automatiquement depuis Apimo." },
      { q: "Comment se déroule un projet de site web ?", a: "En quatre étapes : un premier échange gratuit avec une offre ; le concept et la maquette de vos pages principales avant le développement ; la réalisation dans vos langues et pour le mobile, que vous vérifiez sur une adresse de test et validez ; puis la mise en ligne avec la mesure d'audience en place." },
      { q: "Avec qui vais-je travailler ?", a: "Directement avec Sven Kettel et Fabio Falchero, les fondateurs de DEEV. Celui qui conçoit votre site le réalise aussi : design et développement restent en interne." },
      { q: "Que se passe-t-il après la mise en ligne ?", a: "Nous restons votre interlocuteur. Nous corrigeons les erreurs dans le périmètre convenu ; les modifications ultérieures relèvent de la maintenance ou sont facturées au temps passé." },
      { q: "Mon site sera-t-il trouvé sur Google ?", a: "Nous le construisons pour que les moteurs de recherche puissent le lire : une structure claire, un titre et une description propres à chaque page, et un chargement rapide sur mobile. Le SEO continu et la publicité sont proposés en plus. La boutique en ligne de Vino Amore, par exemple, est bien visible dans la recherche organique." },
      { q: "Travaillez-vous uniquement au Luxembourg ?", a: "Nous sommes basés à Clemency, au Luxembourg, et la plupart de nos clients sont des entreprises luxembourgeoises. Nous travaillons aussi au-delà, par exemple pour un institut de formation en Allemagne." },
    ],
  },

  form: {
    pageTitle: "Parlez-nous de",
    pageAccent: "votre projet.",
    pageLead: "Décrivez en quelques mots ce que vous avez en tête. Cela suffit pour une première réponse.",
    need: "Que doit faire votre nouveau site web ?",
    needPlaceholder: "Nous voulons renouveler notre site actuel et recevoir plus de demandes de rendez-vous.",
    callback: "Merci de me rappeler",
    phone: "Numéro de téléphone",
    more: "Ajouter l'entreprise et le site actuel (facultatif)",
    company: "Entreprise",
    currentSite: "Site web actuel",
    submit: "Demander un projet",
    reply: "Nous répondons personnellement, généralement sous un jour ouvré.",
    reference: "Votre demande concerne",
    configuration: "Votre configuration est jointe",
    similar: "Demander un projet similaire",
  },
};
