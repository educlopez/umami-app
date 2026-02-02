# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

```bash
npm start           # Start Expo dev server (press i for iOS, a for Android)
npm run ios         # Build and run on iOS simulator (requires native build)
npm run android     # Build and run on Android emulator (requires native build)
npm run web         # Start web version
```

## Architecture Overview

This is an Expo 55 React Native app for viewing Umami Analytics data. It uses file-based routing with Expo Router.

### Provider Hierarchy (app/_layout.tsx)

```
GestureHandlerRootView
└── QueryClientProvider (TanStack React Query)
    └── HeroUINativeProvider
        └── AuthProvider (auth state + token management)
            └── ThemeProvider (light/dark/system)
                └── RootLayoutNav (navigation logic)
```

### Navigation Structure

- `app/_layout.tsx` - Root layout with auth redirect logic
- `app/onboarding.tsx` - API token setup flow
- `app/(tabs)/` - Main tab navigation (Dashboard, Projects, Live, Settings)
- `app/project/[id].tsx` - Dynamic route for project details

### Data Flow

1. **Authentication**: Token stored in `expo-secure-store`, validated against Umami API
2. **API Layer** (`src/lib/api.ts`): Wraps Umami Cloud API (`api.umami.is/v1`)
3. **Hooks** (`src/hooks/`): React Query hooks for data fetching with caching
4. **Context**: `AuthContext` for auth state, `ThemeContext` for theming

### Key Patterns

- **Styling**: Tailwind v4 via Uniwind + HeroUI Native components
- **Theme**: Use `useThemeContext()` hook, access `isDark` for conditional classes
- **Data**: Use existing hooks (`useWebsites`, `useStats`, `useLiveVisitors`, etc.)
- **Imports**: Use `@/` path alias (maps to project root)

### Umami API

Base URL: `https://api.umami.is/v1`
Auth header: `x-umami-api-key`

Key endpoints:
- `GET /websites` - List websites
- `GET /websites/:id/stats` - Website stats with date range
- `GET /websites/:id/active` - Live visitor count
- `GET /websites/:id/metrics` - Metrics by type (url, referrer, country, etc.)

### File Organization

```
src/
├── components/     # Reusable UI components
│   ├── Dashboard/  # Dashboard-specific components
│   ├── Live/       # Live visitors components
│   ├── Project/    # Project detail components
│   └── ui/         # Generic UI primitives
├── contexts/       # React Context providers
├── hooks/          # React Query data hooks
├── lib/            # Utilities (api, storage, dates, query-client)
└── types/          # TypeScript types (umami.ts)
```
