import Stack from '@swiftpost/elysium/ui/base/Stack';
import Text from '@swiftpost/elysium/ui/base/Text';
import Link from '@swiftpost/elysium/ui/Link';
import type { Metadata } from 'next';

import CardGrid from '@/components/CardGrid';
import ContactBand from '@/components/ContactBand';
import FeatureGrid from '@/components/FeatureGrid';
import Hero from '@/components/Hero';
import Section from '@/components/Section';
import { homeContent } from '@/content/home';
import { blogPage, contactPage, homePage, projectsPage } from '@/content/pages';
import { site } from '@/content/site';
import PostCard from '@/features/blog/components/PostCard';
import { getPosts } from '@/features/blog/posts';
import ProjectCard from '@/features/projects/components/ProjectCard';
import { latestProjects } from '@/features/projects/projects';
import { pageMetadata } from '@/lib/metadata';
import PageTemplate from '@/templates/PageTemplate';

export const metadata: Metadata = {
  ...pageMetadata({
    title: site.name,
    description: site.description,
    path: homePage.path,
  }),
  // The home page shows the site's name alone, not "Home · name".
  title: { absolute: `${site.name} · ${site.tagline}` },
};

interface SectionHeadingProps {
  heading: string;
  link?: { href: string; label: string };
}

const SectionHeading: React.FC<SectionHeadingProps> = ({ heading, link }) => (
  <Stack
    direction="row"
    justifyContent="space-between"
    alignItems="baseline"
    flexWrap="wrap"
    gap={2}
  >
    <Text variant="h2">{heading}</Text>
    {link !== undefined && <Link href={link.href}>{link.label}</Link>}
  </Stack>
);

/** The home page, built from bands: hero, features, recent projects, latest posts, contact. */
const HomePage: React.FC = () => {
  const posts = getPosts().slice(0, 3);
  const projects = latestProjects(3);
  return (
    <PageTemplate variant="bands">
      <Hero
        title={homeContent.hero.title}
        text={homeContent.hero.text}
        primaryAction={{
          label: site.contact.callToAction,
          href: contactPage.path,
        }}
        secondaryAction={homeContent.hero.secondaryAction}
      />
      <Section tone="alt" spacing={5}>
        <SectionHeading heading={homeContent.features.heading} />
        <FeatureGrid items={homeContent.features.items} />
      </Section>
      {projects.length > 0 && (
        <Section spacing={4}>
          <SectionHeading
            heading={homeContent.projects.heading}
            link={{
              href: projectsPage.path,
              label: homeContent.projects.allLabel,
            }}
          />
          <CardGrid>
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </CardGrid>
        </Section>
      )}
      {posts.length > 0 && (
        <Section tone="alt" spacing={4}>
          <SectionHeading
            heading={blogPage.latestHeading}
            link={{ href: blogPage.path, label: blogPage.allPostsLabel }}
          />
          <CardGrid>
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </CardGrid>
        </Section>
      )}
      <ContactBand
        heading={homeContent.contactBand.heading}
        text={homeContent.contactBand.text}
      />
    </PageTemplate>
  );
};

export default HomePage;
