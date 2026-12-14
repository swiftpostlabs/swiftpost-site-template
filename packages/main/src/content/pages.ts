/**
 * The text of each page and the site's menu. Paths live here too, so a link and its page never disagree.
 */
export const homePage = { path: '/', title: 'Home' } as const;

export const aboutPage = {
  path: '/about/',
  title: 'About',
  description: 'Who we are and how we work.',
} as const;

export const projectsPage = {
  path: '/projects/',
  title: 'Projects',
  description: 'A selection of the work we have done.',
} as const;

export const blogPage = {
  path: '/blog/',
  title: 'Blog',
  description: 'Articles, notes and guides.',
  /** The heading over the latest posts on the home page. */
  latestHeading: 'Latest articles',
  allPostsLabel: 'All articles',
  readMoreLabel: 'Read the article',
  emptyText: 'No articles yet.',
  feedPath: '/blog/feed.xml',
} as const;

export const contactPage = {
  path: '/contact/',
  title: 'Contact',
  description: 'Write to us: we answer within two working days.',
  intro:
    'Tell us what you need. The form opens your email program with the message ready to send; nothing is stored on this site.',
  form: {
    heading: 'Send a request',
    requestTypeLabel: 'What is it about?',
    requestTypes: [
      'A new website',
      'Changes to an existing site',
      'Something else',
    ],
    nameLabel: 'Your name',
    emailLabel: 'Your email',
    messageLabel: 'Message',
    submitLabel: 'Write the email',
    subjectPrefix: 'Request from the website',
    /** Shown after the email program opened. */
    sentText:
      'Your email program should now show the message. If it did not open, write to us directly at',
  },
  directHeading: 'Or reach us directly',
} as const;

export const privacyPage = {
  path: '/privacy/',
  title: 'Privacy policy',
  description: 'What personal data this site handles, and your rights.',
} as const;

export const termsPage = {
  path: '/terms/',
  title: 'Terms of use',
  description: 'The conditions for using this site.',
} as const;

export const constructionPage = {
  path: '/construction/',
  title: 'Coming soon',
  description: 'This page is being built.',
  text: 'We are working on this page. Come back soon, or write to us in the meantime.',
  backLabel: 'Back to the home page',
} as const;

export const notFoundPage = {
  title: 'Page not found',
  text: 'The page you asked for does not exist or has moved.',
  backLabel: 'Back to the home page',
} as const;

/** The header menu, in order. The contact page is reached through the call-to-action button. */
export const navigation = [
  { href: aboutPage.path, label: aboutPage.title },
  { href: projectsPage.path, label: projectsPage.title },
  { href: blogPage.path, label: blogPage.title },
] as const;

/** The footer's links. */
export const footerLinks = [
  { href: contactPage.path, label: contactPage.title },
  { href: privacyPage.path, label: privacyPage.title },
  { href: termsPage.path, label: termsPage.title },
] as const;

/** Wording the frame uses: menus, landmarks, the cookie notice. */
export const frameText = {
  mainMenuLabel: 'Main menu',
  footerMenuLabel: 'Useful links',
  openMenuLabel: 'Open the menu',
  closeMenuLabel: 'Close the menu',
  skipToContent: 'Skip to content',
  breadcrumbLabel: 'Breadcrumb',
  copyright: 'All rights reserved.',
  templateCredit: 'Built with the SwiftPost site template.',
  cookieNotice: {
    text: 'This site uses cookies to measure visits. You can accept or refuse them; refusing changes nothing else.',
    accept: 'Accept',
    refuse: 'Refuse',
    moreLabel: 'Privacy policy',
  },
  colorMode: {
    button: 'Color mode',
    system: 'Follow the system',
    light: 'Light',
    dark: 'Dark',
  },
} as const;
