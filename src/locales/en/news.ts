/** The journal: the index, an article, and the homepage teaser. */
export const news = {
  eyebrow: "Blog",
  title: "Notes from the work.",
  lead:
    "What we learn building systems in Luxembourg: funding that is worth claiming, engineering that turned out to be worth the argument, and the parts of an AI project nobody puts in the brochure.",
  topics: {
    funding: "Funding",
    engineering: "Engineering",
    ai: "AI",
    websites: "Websites",
  },
  all: "All",
  readingTime: (n: number) => `${n} min read`,
  count: (n: number) => `${n} ${n === 1 ? "article" : "articles"}`,
  /** Homepage teaser. */
  teaserEyebrow: "From the blog",
  teaserTitle: "What we have been working out.",
  teaserCta: "Read the blog",
  /** Article page. */
  back: "All articles",
  published: "Published",
  next: "Next article",
  share: "Written by DEEV",
  /** Below every article on websites (since 7 Dec 2026): the two ways in. */
  websiteCta: { title: "Questions about your own website?", calc: "What will my website cost?", request: "Request a project" },
  talk: "Got a project this touches? Talk to us.",
};
