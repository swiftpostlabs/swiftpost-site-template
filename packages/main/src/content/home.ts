/** The home page's text. Icons are names from `@/components/icons`. */
export const homeContent = {
  hero: {
    title: 'Static websites that are quick to build and easy to keep.',
    text: 'Start from ready-made pages, sections and a blog, change the words and the colors, and publish to any static host.',
    secondaryAction: { label: 'See the projects', href: '/projects/' },
  },
  features: {
    heading: 'What you get',
    items: [
      {
        icon: 'speed',
        title: 'Fast by default',
        text: 'Every page is plain HTML, built ahead of time and served from any static host.',
      },
      {
        icon: 'palette',
        title: 'Light and dark',
        text: 'A theme with both color schemes, switched without a flash, and accessible contrast.',
      },
      {
        icon: 'article',
        title: 'An MDX blog',
        text: 'Write posts in Markdown with tables, callouts and your own components.',
      },
      {
        icon: 'devices',
        title: 'Ready for phones',
        text: 'Every section and page adapts from a small phone to a wide screen.',
      },
    ],
  },
  projects: {
    heading: 'Recent projects',
    allLabel: 'All projects',
  },
  contactBand: {
    heading: 'Have a project in mind?',
    text: 'Tell us about it: we answer within two working days.',
  },
} as const;
