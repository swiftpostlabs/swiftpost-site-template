import Box from '@swiftpost/elysium/ui/base/Box';
import ButtonLink from '@swiftpost/elysium/ui/ButtonLink';
import Image from '@swiftpost/elysium/ui/Image';
import Link from '@swiftpost/elysium/ui/Link';
import type { MDXComponents } from 'mdx/types';

import Callout from '@/features/blog/components/Callout';
import { calloutTypes, type CalloutType } from '@/features/blog/remarkCallouts';

const isCalloutType = (value: unknown): value is CalloutType =>
  typeof value === 'string' &&
  (calloutTypes as readonly string[]).includes(value);

const codeFont =
  'ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace';

// Props are typed by hand: @types/mdx derives them from the global JSX namespace, which React 19 removed.
/**
 * How a post's Markdown renders, and the components a post may use by name in MDX (`<Callout>`, `<ButtonLink>`,
 * `<Image>`). Add a component here to offer it to every post.
 */
export const mdxComponents: MDXComponents = {
  a: ({ href, children }: React.ComponentProps<'a'>) => (
    <Link href={href ?? ''}>{children}</Link>
  ),
  img: ({ src, alt }: React.ComponentProps<'img'>) =>
    typeof src === 'string' ?
      <Image source={src} alt={alt ?? ''} loading="lazy" />
    : null,
  aside: ({ children, ...props }: Record<string, unknown>) => {
    const type = props['data-callout'];
    const title = props['data-title'];
    return isCalloutType(type) ?
        <Callout
          type={type}
          title={typeof title === 'string' ? title : undefined}
        >
          {children as React.ReactNode}
        </Callout>
      : <aside>{children as React.ReactNode}</aside>;
  },
  blockquote: ({ children }: React.ComponentProps<'blockquote'>) => (
    <Box
      component="blockquote"
      sx={{
        borderLeft: 4,
        borderColor: 'primary.main',
        paddingLeft: 2,
        marginX: 0,
        color: 'text.secondary',
      }}
    >
      {children}
    </Box>
  ),
  pre: ({ children }: React.ComponentProps<'pre'>) => (
    <Box
      component="pre"
      sx={{
        bgcolor: 'surface.alt',
        border: 1,
        borderColor: 'divider',
        borderRadius: 1,
        padding: 2,
        overflowX: 'auto',
        fontSize: '0.875rem',
        '& code': { bgcolor: 'transparent', padding: 0 },
      }}
    >
      {children}
    </Box>
  ),
  code: ({ children, className }: React.ComponentProps<'code'>) => (
    <Box
      component="code"
      className={className}
      sx={{
        fontFamily: codeFont,
        fontSize: '0.9em',
        bgcolor: 'surface.alt',
        borderRadius: 0.5,
        paddingX: 0.5,
      }}
    >
      {children}
    </Box>
  ),
  table: ({ children }: React.ComponentProps<'table'>) => (
    <Box sx={{ overflowX: 'auto' }}>
      <Box
        component="table"
        sx={{
          borderCollapse: 'collapse',
          width: '100%',
          '& th, & td': {
            border: 1,
            borderColor: 'divider',
            paddingX: 1.5,
            paddingY: 1,
            textAlign: 'left',
          },
          '& th': { bgcolor: 'surface.alt' },
        }}
      >
        {children}
      </Box>
    </Box>
  ),
  details: ({ children }: React.ComponentProps<'details'>) => (
    <Box
      component="details"
      sx={{
        border: 1,
        borderColor: 'divider',
        borderRadius: 1,
        paddingX: 2,
        paddingY: 1,
        '& summary': { cursor: 'pointer', fontWeight: 600 },
      }}
    >
      {children}
    </Box>
  ),
  Callout,
  ButtonLink,
  Image,
};
