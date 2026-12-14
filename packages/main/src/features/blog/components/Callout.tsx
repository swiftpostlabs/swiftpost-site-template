import Alert from '@swiftpost/elysium/ui/base/Alert';
import AlertTitle from '@swiftpost/elysium/ui/base/AlertTitle';

import type { CalloutType } from '@/features/blog/remarkCallouts';

const severities = {
  note: 'info',
  info: 'info',
  tip: 'success',
  success: 'success',
  warning: 'warning',
  caution: 'warning',
  danger: 'error',
} as const;

interface Props {
  type?: CalloutType;
  title?: string;
  children: React.ReactNode;
}

/** A highlighted box in a post: `:::tip[Title]` in Markdown, or `<Callout type="tip">` in MDX. */
const Callout: React.FC<Props> = ({ type = 'note', title, children }) => (
  <Alert
    severity={severities[type]}
    variant="outlined"
    component="aside"
    sx={{ '& .MuiAlert-message > *:last-child': { marginBottom: 0 } }}
  >
    {title !== undefined && <AlertTitle>{title}</AlertTitle>}
    {children}
  </Alert>
);

export default Callout;
