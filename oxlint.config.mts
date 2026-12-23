import { next } from '@gv-tech/oxc-config/next';
import { vite } from '@gv-tech/oxc-config/vite';
import { defineConfig } from 'oxlint';

/**
 * Oxlint configuration for Next.js projects. Uses @gv-tech/oxc-config for sensible defaults. For more information on
 * configuration options, see: https://github.com/Garcia-Ventures/oxc-config
 */
export default defineConfig({
  extends: [vite, next],
  // `extends` drops `env`, so restore browser + Node globals here. Without them
  // `no-undef` flags `require`/`module` in tailwind.config.js and `console` in
  // scripts/ (see @gv-tech/oxc-config base.js + compose.js notes on extends).
  env: { browser: true, node: true },
  rules: {
    // Automatic JSX runtime (tsconfig `jsx: react-jsx`, React 19) — no React import needed.
    'react/react-in-jsx-scope': 'off',
    // Load global styles and register Vitest matchers for their side effects.
    'import/no-unassigned-import': ['warn', { allow: ['./globals.css', '@testing-library/jest-dom/vitest'] }],
  },
  overrides: [
    {
      files: ['src/lib/game/sound.ts'],
      rules: { 'eslint/no-console': ['warn', { allow: ['warn'] }] },
    },
    {
      files: ['src/components/copy-button.tsx'],
      rules: { 'eslint/no-console': ['warn', { allow: ['error'] }] },
    },
    {
      // CLI scripts intentionally log and use loose types. The shared preset means to
      // ignore these entirely, but its ignorePatterns don't apply through the TS-config
      // extends chain, so scope them down here instead.
      files: ['scripts/**'],
      rules: { 'eslint/no-console': 'off', 'typescript/no-explicit-any': 'off' },
    },
    {
      // Intentional logging: analytics pipeline, Supabase client, game audio fallbacks.
      files: ['src/lib/analytics.ts', 'src/lib/supabase.ts', 'src/app/not-found.tsx'],
      rules: { 'eslint/no-console': 'off' },
    },
  ],
});
