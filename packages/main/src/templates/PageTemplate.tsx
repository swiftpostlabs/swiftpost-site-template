import Box from '@swiftpost/elysium/ui/base/Box';
import StackLayout from '@swiftpost/elysium/layouts/StackLayout';
import ContentFittedStack from '@swiftpost/elysium/ui/ContentFittedStack';

import Footer from '@/components/Footer';
import Header from '@/components/Header';
import SkipLink from '@/components/SkipLink';
import TopBar from '@/components/TopBar';
import { containerMaxWidth } from '@/styles/staticTheme';

interface Props {
  /**
   * `fitted` centers the content in the site's container with page margins, for pages of text; `bands` gives
   * the content the full width, for pages built from `Section` bands.
   */
  variant?: 'fitted' | 'bands';
  children: React.ReactNode;
}

/** Every page's frame: top bar, header, content, footer kept at the bottom. */
const PageTemplate: React.FC<Props> = ({ variant = 'fitted', children }) => (
  <StackLayout
    slotProps={{
      mainContainer: {
        children: (
          <>
            <SkipLink />
            <TopBar />
            <Header />
            {variant === 'fitted' ?
              <ContentFittedStack
                component="main"
                id="main"
                tabIndex={-1}
                contentMaxWidth={containerMaxWidth}
                paddingX={{ xs: 2, md: 3 }}
                paddingY={{ xs: 4, md: 6 }}
                spacing={4}
                sx={{ flexGrow: 1 }}
              >
                {children}
              </ContentFittedStack>
            : <Box
                component="main"
                id="main"
                tabIndex={-1}
                sx={{ flexGrow: 1 }}
              >
                {children}
              </Box>
            }
          </>
        ),
      },
      footerContainer: {
        children: <Footer />,
      },
    }}
  />
);

export type PageTemplateProps = Props;
export default PageTemplate;
