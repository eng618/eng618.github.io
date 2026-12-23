# Repository Guidelines

## Project Structure

Add routes and layouts in `src/app/`. Keep shared React components in `src/components/`, hooks in `src/hooks/`, and reusable logic in `src/lib/`. Edit posts and notes in `content/posts/` and `content/notes/`. Put static assets in `public/`. The build generates `out/` for GitHub Pages.

## Development Commands

Use Node.js 22 or newer and Bun 1.3.9.

- `bun install` installs dependencies.
- `bun run dev` syncs career data and starts Next.js locally.
- `bun run build` syncs career data and exports the static site.
- `bun run validate` checks data, formatting, lint, and types, then runs tests and builds the site.

## Coding Style

Use TypeScript, two-space indentation, and single quotes. Name files in kebab-case, components in PascalCase, and hooks in camelCase starting with `use`. For example, export `useCrudPanel` from `use-crud-panel.ts`. Use `@/` for imports rooted at `src/`. Run `bun run format` for Oxfmt and `bun run lint` for Oxlint.

## Testing

Place Vitest tests in the nearest `__tests__/` directory. Use `*.test.ts` for logic and `*.test.tsx` for React components. Test user interactions with React Testing Library and jsdom. Add regression tests for bug fixes. Vitest has no configured coverage threshold.

Run `bun run vitest run` for the full suite or `bun run vitest run src/components/__tests__/hero.test.tsx` for one component.

## Commits and Pull Requests

Follow the short, imperative commit subjects in Git history, such as `fix: preserve heading text` or `feat: add post filters`. In pull requests, explain the change, link related issues, and report validation results. Include screenshots for visible changes.
