/**
 * Everything that names or describes the site: a derived site edits this file, `pages.ts`, and the posts in
 * `blog/`, and leaves the components alone.
 */
export interface SiteConfig {
  name: string;
  url: string;
  language: string;
  locale: string;
  tagline: string;
  description: string;
  author: { name: string; email: string };
  contact: {
    email: string;
    phone: string;
    whatsapp: boolean;
    telegram: string;
    address: string;
    callToAction: string;
  };
  social: readonly { label: string; href: string }[];
  sharePreview: { src: string; width: number; height: number; alt: string };
  features: { cookieConsent: boolean };
  templateAttribution: boolean;
}

// Typed by the interface, not `as const`: the values are settings a derived site changes.
export const site: SiteConfig = {
  name: 'SwiftPost',
  /** The address the built site is published at, with the base path and without a trailing slash. */
  url: 'https://swiftpostlab.github.io/swiftpost-site-template',
  /** `<html lang>`, and Open Graph's locale. */
  language: 'en',
  locale: 'en_US',
  tagline: 'Static websites that are quick to build and easy to keep.',
  description:
    'A batteries-included website template: Next.js static export, MUI, light and dark themes, an MDX blog, and ready-made pages.',
  author: {
    name: 'SwiftPost',
    email: 'swiftpostlab@gmail.com',
  },
  contact: {
    email: 'swiftpostlab@gmail.com',
    /** In international format; leave empty to hide the phone, WhatsApp and Telegram links. */
    phone: '',
    whatsapp: false,
    telegram: '',
    /** Leave empty to hide the address. */
    address: '',
    /** The main call to action, on buttons that lead to the contact page. */
    callToAction: 'Get in touch',
  },
  social: [{ label: 'GitHub', href: 'https://github.com/swiftpostlab' }],
  /** The image shown when a page is shared, 1200 × 630, in `public/`. Leave `src` empty for none. */
  sharePreview: {
    src: '',
    width: 1200,
    height: 630,
    alt: '',
  },
  features: {
    /**
     * Shows the cookie notice. Turn it on only when the site adds analytics or other tracking: a plain static
     * site sets no cookies and needs no notice.
     */
    cookieConsent: false,
  },
  /** Credits the template in the footer. */
  templateAttribution: true,
};

const digitsOnly = (phone: string) => phone.replace(/[^\d+]/g, '');

export const phoneHref = `tel:${digitsOnly(site.contact.phone)}`;
export const whatsappHref = `https://wa.me/${digitsOnly(site.contact.phone).replace('+', '')}`;
export const telegramHref = `https://t.me/${site.contact.telegram}`;
export const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.contact.address)}`;
