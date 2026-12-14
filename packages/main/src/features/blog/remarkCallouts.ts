import type { Root } from 'mdast';

/**
 * Turns `:::` blocks (remark-directive's container directives) into callouts and collapsible sections:
 *
 * ```md
 * :::tip[Optional title]
 * Text of the tip.
 * :::
 *
 * :::details[Click to open]
 * Hidden text.
 * :::
 * ```
 *
 * Callouts become `<aside data-callout="tip" data-title="…">`, which the blog's MDX components render; any
 * other directive is put back as the text it was written as, so a stray `:word` in a sentence survives.
 */
export const calloutTypes = [
  'note',
  'tip',
  'info',
  'success',
  'warning',
  'caution',
  'danger',
] as const;

export type CalloutType = (typeof calloutTypes)[number];

interface DirectiveNode {
  type: 'containerDirective' | 'leafDirective' | 'textDirective';
  name: string;
  children: MdNode[];
  data?: Record<string, unknown>;
}

interface MdNode {
  type: string;
  children?: MdNode[];
  value?: string;
  data?: Record<string, unknown>;
}

const isDirective = (node: MdNode): node is DirectiveNode & MdNode =>
  node.type === 'containerDirective' ||
  node.type === 'leafDirective' ||
  node.type === 'textDirective';

const isCalloutType = (name: string): name is CalloutType =>
  (calloutTypes as readonly string[]).includes(name);

const textOf = (node: MdNode): string =>
  node.value ?? (node.children ?? []).map(textOf).join('');

/** Removes the `[label]` paragraph remark-directive puts first, and returns its text. */
const takeLabel = (node: DirectiveNode): string | undefined => {
  const [first] = node.children;
  if (first?.data?.directiveLabel !== true) {
    return undefined;
  }
  node.children = node.children.slice(1);
  return textOf(first);
};

const transform = (node: MdNode) => {
  for (const child of node.children ?? []) {
    transform(child);
  }
  if (!isDirective(node)) {
    return;
  }
  if (node.type === 'containerDirective' && isCalloutType(node.name)) {
    const title = takeLabel(node);
    node.data = {
      hName: 'aside',
      hProperties: {
        dataCallout: node.name,
        ...(title !== undefined && { dataTitle: title }),
      },
    };
    return;
  }
  if (node.type === 'containerDirective' && node.name === 'details') {
    const summary = takeLabel(node) ?? '';
    node.children = [
      {
        type: 'paragraph',
        children: [{ type: 'text', value: summary }],
        data: { hName: 'summary' },
      },
      ...node.children,
    ];
    node.data = { hName: 'details' };
    return;
  }
  // Not ours: show it as written. Text directives are the common accident (`at 10:30`, `note:this`).
  const marker =
    node.type === 'textDirective' ? ':'
    : node.type === 'leafDirective' ? '::'
    : ':::';
  node.children = [
    { type: 'text', value: `${marker}${node.name}` },
    ...node.children,
  ];
  node.data = { hName: node.type === 'textDirective' ? 'span' : 'div' };
};

const remarkCallouts = () => (tree: Root) => {
  transform(tree as unknown as MdNode);
};

export default remarkCallouts;
