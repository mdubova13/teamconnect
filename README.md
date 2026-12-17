# TeamConnect

A living org map for companies with flexible team structures: see teams, roles and open positions, find people by skill, and request structure changes that HR approves.

Built with React, TypeScript, Tailwind CSS v4 and Storybook.

- App: https://mdubova13.github.io/teamconnect/
- UI-kit (Storybook): https://mdubova13.github.io/teamconnect/storybook/

`pnpm run deploy` builds both and publishes them to the `gh-pages` branch, which GitHub Pages serves.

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
- `src/data.ts` mock data and domain types; `src/store.tsx` app state (React context, saved to localStorage)

## Main user flow

Team map (nested circles: departments, teams, people) → zoom into a team → select an open role → request form (validation, allocation check) → request sent → switch **Viewing as** to HR → Requests (approve, or reject with a reason) → the role is filled on the map and the team page.

Use **Viewing as** in the header to switch between the team lead (Andrii Melnyk) and HR (Olena Koval). The reset button restores the demo data.
