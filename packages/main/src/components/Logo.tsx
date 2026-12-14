import Text from '@swiftpost/elysium/ui/base/Text';

import { site } from '@/content/site';

/**
 * The site's name as a wordmark, with its capitals in the accent color. A site with a logo file replaces this
 * with an image (see giordytech's mask pattern in the styling skill).
 */
const Logo: React.FC = () => (
  <Text component="span" variant="h4" fontWeight={500}>
    {(site.name.match(/\p{Lu}|\P{Lu}+/gu) ?? []).map((part, index) =>
      /\p{Lu}/u.test(part) ?
        <Text
          key={index}
          component="span"
          variant="inherit"
          fontWeight={700}
          color="surface.link"
        >
          {part}
        </Text>
      : part,
    )}
  </Text>
);

export default Logo;
