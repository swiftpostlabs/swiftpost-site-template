import { projects, type Project } from '@/content/projects';
import { projectsPage } from '@/content/pages';

export const projectPath = (slug: string) => `${projectsPage.path}${slug}/`;

export const findProject = (slug: string): Project | undefined =>
  projects.find((project) => project.slug === slug);

/** The newest projects first, as many as asked. */
export const latestProjects = (count: number) =>
  [...projects].sort((a, b) => b.year - a.year).slice(0, count);
