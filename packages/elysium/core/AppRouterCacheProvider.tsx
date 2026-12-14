import {
  AppRouterCacheProvider as MUIAppRouterCacheProvider,
  type AppRouterCacheProviderProps,
} from '@mui/material-nextjs/v16-appRouter';

/** MUI's Emotion cache for the Next App Router, with elysium's cache key. */
const AppRouterCacheProvider: React.FC<AppRouterCacheProviderProps> = ({
  children,
  options,
  ...otherProps
}) => (
  <MUIAppRouterCacheProvider
    options={{ key: 'elysium', ...options }}
    {...otherProps}
  >
    {children}
  </MUIAppRouterCacheProvider>
);

export default AppRouterCacheProvider;
