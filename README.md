# TeamConnect

A living org map for companies with flexible team structures: see teams, roles and open positions, find people by skill, and request structure changes that HR approves.

UI-kit and key screens, built with React, TypeScript, Tailwind CSS v4 and Storybook.

## Run

Requires Node.js 20+ and pnpm.

```sh
pnpm install
pnpm storybook   # UI-kit at http://localhost:6006
pnpm dev         # app at http://localhost:5173
```

## Structure

- `src/index.css` design tokens (colours, typography, radius)
- `src/ui/` UI-kit components, each with a `*.stories.tsx` file
- `src/screens/` app screens built from the UI-kit; `org-map.tsx` is the circle-packing map (d3-hierarchy)
- `src/data.ts`, `src/store.tsx` mock data and in-memory state

## Main user flow

Team map (nested circles: departments, teams, people) → zoom into a team → select an open role → request form (validation) → request sent → Requests (HR approves or rejects) → the role is filled on the team page.
