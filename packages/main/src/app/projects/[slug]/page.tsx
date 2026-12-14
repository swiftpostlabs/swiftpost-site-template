import Chip from '@swiftpost/elysium/ui/base/Chip';
import Stack from '@swiftpost/elysium/ui/base/Stack';
import Text from '@swiftpost/elysium/ui/base/Text';
import ButtonLink from '@swiftpost/elysium/ui/ButtonLink';
import Image from '@swiftpost/elysium/ui/Image';
import Link from '@swiftpost/elysium/ui/Link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import PageHeader from '@/components/PageHeader';
import Prose from '@/components/Prose';
import { projectsPage } from '@/content/pages';
import { projects, projectsText } from '@/content/projects';
import { findProject, projectPath } from '@/features/projects/projects';
import { pageMetadata } from '@/lib/metadata';
import PageTemplate from '@/templates/PageTemplate';

interface Props {
  params: Promise<{ slug: string }>;
}

/** A static export builds only the pages listed here. */
export const dynamicParams = false;

export const generateStaticParams = () =>
  projects.map(({ slug }) => ({ slug }));

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const project = findProject((await params).slug);
  return project === undefined ?
      {}
    : pageMetadata({
        title: project.title,
        description: project.summary,
        path: projectPath(project.slug),
        image: project.image === '' ? undefined : project.image,
      });
};

/** One project: summary, image, text, tags and its link. */
const ProjectPage = async ({ params }: Props) => {
  const project = findProject((await params).slug);
  if (project === undefined) {
    notFound();
  }
  return (
    <PageTemplate>
      <PageHeader
        title={project.title}
        intro={project.summary}
        parents={[{ href: projectsPage.path, label: projectsPage.title }]}
        meta={
          <Stack
            direction="row"
            spacing={1}
            flexWrap="wrap"
            useFlexGap
            alignItems="center"
          >
            <Text color="text.secondary">{`${projectsText.yearLabel}: ${String(project.year)}`}</Text>
            {project.tags.map((tag) => (
              <Chip key={tag} label={tag} size="small" />
            ))}
          </Stack>
        }
      />
      {project.image !== '' && (
        <Image
          source={project.image}
          alt={project.imageAlt}
          style={{
            width: '100%',
            maxHeight: 480,
            objectFit: 'cover',
            borderRadius: 8,
          }}
        />
      )}
      <Prose>
        {project.body.map((paragraph) => (
          <Text key={paragraph}>{paragraph}</Text>
        ))}
      </Prose>
      <Stack direction="row" spacing={3} alignItems="center">
        {project.link !== '' && (
          <ButtonLink
            variant="contained"
            href={project.link}
            target="_blank"
            rel="noopener"
          >
            {projectsText.linkLabel}
          </ButtonLink>
        )}
        <Link href={projectsPage.path}>{projectsText.backLabel}</Link>
      </Stack>
    </PageTemplate>
  );
};

export default ProjectPage;
