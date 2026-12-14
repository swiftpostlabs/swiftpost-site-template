import Card from '@swiftpost/elysium/ui/base/Card';
import CardContent from '@swiftpost/elysium/ui/base/CardContent';
import Chip from '@swiftpost/elysium/ui/base/Chip';
import Stack from '@swiftpost/elysium/ui/base/Stack';
import Text from '@swiftpost/elysium/ui/base/Text';
import CardLink from '@swiftpost/elysium/ui/CardLink';
import Image from '@swiftpost/elysium/ui/Image';

import type { Project } from '@/content/projects';
import { projectPath } from '@/features/projects/projects';

interface Props {
  project: Project;
}

/** A project in a grid: image, title, year, summary and tags, linking to the project's page. */
const ProjectCard: React.FC<Props> = ({ project }) => (
  <Card variant="outlined" sx={{ height: '100%' }}>
    <CardLink href={projectPath(project.slug)} sx={{ height: '100%' }}>
      {project.image !== '' && (
        <Image
          source={project.image}
          alt={project.imageAlt}
          style={{
            width: '100%',
            aspectRatio: '16 / 9',
            objectFit: 'cover',
            display: 'block',
          }}
        />
      )}
      <CardContent>
        <Stack spacing={1}>
          <Text variant="h5" component="h3">
            {project.title}
          </Text>
          <Text variant="body2" color="text.secondary">
            {project.year}
          </Text>
          <Text>{project.summary}</Text>
          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            {project.tags.map((tag) => (
              <Chip key={tag} label={tag} size="small" />
            ))}
          </Stack>
        </Stack>
      </CardContent>
    </CardLink>
  </Card>
);

export default ProjectCard;
