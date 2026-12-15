---
name: ref-spst-js-elysium
description: "SwiftPost Elysium UI library reference. Use when: importing components from @swiftpost/elysium, choosing between base and enhanced UI primitives, wiring providers, or using Elysium-specific slots, sx utilities, and theme helpers."
metadata:
  shareable-skills.owner-prefix: "spst"
  shareable-skills.owner: "swiftpostlabs/swiftpost-site-template"
  shareable-skills.domain: "js"
  shareable-skills.visibility: "repo-local"
  shareable-skills.reason: "This skill documents the template's local @swiftpost/elysium package."
---

# SwiftPost Elysium

## Purpose

Document the SwiftPost-specific UI layer built in `@swiftpost/elysium`. Use this skill when the task depends on package-specific imports, wrappers, theme helpers, or conventions that do not generalize to other projects.

## When to use this skill

- Importing or using any component from `@swiftpost/elysium`.
- Choosing between base (MUI wrapper) and enhanced components.
- Wiring Elysium providers or theme objects.
- Using Elysium-specific utilities like `spreadSx`.
- Confirming package-specific import paths or component names.

## Import Strategy

**Never import from `@mui/material` directly in the app package.** App UI goes through Elysium.

| What | Import From |
|------|-------------|
| MUI base components | `@swiftpost/elysium/ui/base/{ComponentName}` |
| Enhanced components | `@swiftpost/elysium/ui/{ComponentName}` |
| Hooks | `@swiftpost/elysium/ui/{hookName}` |
| Types (`SxProps`, `InferSlotsFromSlotProps`, etc.) | `@swiftpost/elysium/ui/types` |
| Style utilities (`spreadSx`) | `@swiftpost/elysium/utils/styles/sxProps` |
| Theme provider | `@swiftpost/elysium/core/ThemeProvider` |
| Cache provider | `@swiftpost/elysium/core/AppRouterCacheProvider` |
| Default theme | `@swiftpost/elysium/themes/gamut` |
| Theme factory | `@swiftpost/elysium/themes/createSiteTheme` |
| Base path helpers | `@swiftpost/elysium/utils/basePath` |
| Static theme options | `@swiftpost/elysium/themes/gamut/static` |
| Color tokens | `@swiftpost/elysium/colors/material` |
| MUI Icons | `@mui/icons-material` |

## The App Imports UI Only Through Elysium

Code in `packages/main` never imports from `@mui/material`. Base components come from
`@swiftpost/elysium/ui/base/<Name>`, and enhanced ones from `@swiftpost/elysium/ui/<Name>`. When a MUI
component has no alias yet, add a one-line alias file in `packages/elysium/ui/base/` first
(`export * from '@mui/material/<Name>'; export { default } from '@mui/material/<Name>';`), then import
that. Icons are the exception: import them from `@mui/icons-material`. Keeping MUI behind elysium is
what lets the library move to its own repository, or swap an implementation, without touching the sites.

## Base Components

Thin re-exports of MUI components. Import from `@swiftpost/elysium/ui/base/*`.

| Component | MUI Source | Notes |
|-----------|-----------|-------|
| `Alert` | `@mui/material/Alert` | |
| `Autocomplete` | `@mui/material/Autocomplete` | |
| `Box` | `@mui/material/Box` | |
| `Breadcrumbs` | `@mui/material/Breadcrumbs` | |
| `Button` | `@mui/material/Button` | For navigation, use `ButtonLink`. |
| `Card`, `CardContent`, `CardMedia` | `@mui/material/Card…` | For a clickable card, use `CardLink`. |
| `Chip` | `@mui/material/Chip` | |
| `Container`, `Divider`, `Grid`, `Paper` | `@mui/material/…` | |
| `IconButton` | `@mui/material/IconButton` | |
| `List`, `ListItem` | `@mui/material/List…` | |
| `Checkbox` | `@mui/material/Checkbox` | |
| `FormControl` | `@mui/material/FormControl` | |
| `FormLabel` | `@mui/material/FormLabel` | |
| `Link` | `@mui/material/Link` | Base link only. For navigation, use the enhanced `Link`. |
| `MenuItem` | `@mui/material/MenuItem` | |
| `Modal` | `@mui/material/Modal` | |
| `Radio` | `@mui/material/Radio` | |
| `RadioGroup` | `@mui/material/RadioGroup` | |
| `Select` | `@mui/material/Select` | |
| `Stack` | `@mui/material/Stack` | |
| `Text` | `@mui/material/Typography` | Always use `Text`, never `Typography`. |
| `TextField` | `@mui/material/TextField` | |

### Text Rename

MUI `Typography` is renamed to `Text` across the package.

```tsx
import Text from '@swiftpost/elysium/ui/base/Text';
import type { TextProps } from '@swiftpost/elysium/ui/base/Text';
```

## Enhanced Components

### Link, ButtonLink, CardLink

Client components that route site paths (`/about/`) through `next/link`, so the base path and prefetching
apply, and open full URLs as plain links. `Link` takes `external` (new tab, `rel="noopener"`) and
`inheritStyle`. A server page can render them, because the `component={NextLink}` hand-off happens inside
the client component.

### Image

`@swiftpost/elysium/ui/Image` uses `next/image` for imported images and falls back to a plain `<img>` for
address sources, adding the base path with `withBasePath`.

### ColorModeMenu

`@swiftpost/elysium/ui/ColorModeMenu` switches system, light and dark through MUI's `useColorScheme`. Pass
`labels` for another language. Needs a theme from `createSiteTheme`.

### ContentFittedStack

`@swiftpost/elysium/ui/ContentFittedStack` provides constrained centered content inside a full-width stack container.

### StackLayout

`@swiftpost/elysium/layouts/StackLayout` is the package layout primitive for full-height stacks with optional footer slots.

## Providers and Theme

- `@swiftpost/elysium/core/AppRouterCacheProvider` wraps the MUI Emotion cache for App Router.
- `@swiftpost/elysium/core/ThemeProvider` is the client wrapper around the theme.
- `@swiftpost/elysium/themes/createSiteTheme` builds a theme from static options and light and dark
  `SchemeColors`, as CSS variables with a `surface` palette (`alt`, `footer`, `footerText`,
  `footerLink`, `link`), a focus ring, flat buttons, and accent text in the link color.
- `@swiftpost/elysium/themes/gamut` exports Gamut, the default theme: giordytech's colors with
  Neve-like shapes and a system font.
- `@swiftpost/elysium/themes/gamut/static` exports SSR-safe values: `staticThemeOptions`,
  `containerMaxWidth`, `colorSchemeAttribute`, `darkSchemeClass`.

## Elysium-Specific Styling Helpers

- Use `spreadSx` from `@swiftpost/elysium/utils/styles/sxProps` when merging `sx` values.
- Use `InferSlotsFromSlotProps` from `@swiftpost/elysium/ui/types` when defining slot-based APIs.
- Wrap reusable UI primitives in `memo` and keep `componentBaseName` stable for CSS targeting.

For SwiftPost-specific styling guidance, see the `ref-spst-js-styling` skill.
