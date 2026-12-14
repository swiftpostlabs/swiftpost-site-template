/**
 * The projects shown on the projects pages and the home page, newest first. `slug` names the project's page
 * (`/projects/<slug>/`); `image` is a path in `public/`, or empty for none.
 */
export interface Project {
  slug: string;
  title: string;
  summary: string;
  year: number;
  tags: readonly string[];
  image: string;
  imageAlt: string;
  /** The project's own site or repository, or empty. */
  link: string;
  /** The project page's text, one string per paragraph. */
  body: readonly string[];
}

export const projects: readonly Project[] = [
  {
    slug: 'example-shop',
    title: 'Example shop',
    summary:
      'A small catalog site for a local shop, with opening hours and a map.',
    year: 2026,
    tags: ['Website', 'Local business'],
    image: '',
    imageAlt: '',
    link: '',
    body: [
      'The shop needed a page customers could find from their phones: what it sells, when it is open, and how to get there.',
      'We built a three-page static site with a contact form that opens the visitor’s email program.',
    ],
  },
  {
    slug: 'example-portfolio',
    title: 'Example portfolio',
    summary: 'A personal portfolio with a project gallery and a blog.',
    year: 2025,
    tags: ['Portfolio', 'Blog'],
    image: '',
    imageAlt: '',
    link: '',
    body: [
      'A designer wanted one place for their work and their writing.',
      'The projects pages and the MDX blog of this template come from that site.',
    ],
  },
];

export const projectsText = {
  yearLabel: 'Year',
  linkLabel: 'Visit the project',
  backLabel: 'All projects',
} as const;
