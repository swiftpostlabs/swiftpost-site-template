/** The about page: a simple page of text, the pattern for any page that is mostly prose. */
export const aboutContent = {
  intro:
    'SwiftPost builds small, fast websites for people and businesses who want to be found and to look good on every screen.',
  sections: [
    {
      heading: 'How we work',
      paragraphs: [
        'We start from what your visitors need to find, then design the fewest pages that answer it.',
        'Sites are static: no server to maintain, nothing to update, and hosting that costs little or nothing.',
      ],
    },
    {
      heading: 'What we use',
      paragraphs: [
        'Next.js and React to build the pages, MUI for the components, and Markdown for the articles.',
      ],
    },
  ],
} as const;
