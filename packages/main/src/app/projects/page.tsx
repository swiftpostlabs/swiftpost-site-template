import type { Metadata } from 'next';

import CardGrid from '@/components/CardGrid';
import PageHeader from '@/components/PageHeader';
import { projectsPage } from '@/content/pages';
import { projects } from '@/content/projects';
import ProjectCard from '@/features/projects/components/ProjectCard';
import { pageMetadata } from '@/lib/metadata';
import PageTemplate from '@/templates/PageTemplate';

export const metadata: Metadata = pageMetadata(projectsPage);

/** Every project, as a grid of cards. */
const ProjectsPage: React.FC = () => (
  <PageTemplate>
    <PageHeader title={projectsPage.title} intro={projectsPage.description} />
    <CardGrid>
      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </CardGrid>
  </PageTemplate>
);

export default ProjectsPage;
