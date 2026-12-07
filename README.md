# vue3_typescript

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Type Support for `.vue` Imports in TS

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) to make the TypeScript language service aware of `.vue` types.

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Import Path Alias

The project uses `@/` as an alias for the `src/` directory. For example:

```ts
import { useMemberStore } from '@/stores/members';
```

The alias is configured in both places needed by the development workflow:

- `tsconfig.app.json` maps `@/*` to `./src/*` for TypeScript and editor support.
- `vite.config.ts` maps `@` to the absolute path of `src` for Vite resolution.
- `tsconfig.json` references `tsconfig.app.json`; app-specific compiler options are defined in the latter.

## shadcn-vue

The project is initialized for shadcn-vue with Tailwind CSS v4. The CLI configuration is in `components.json`, shared class utilities are in `src/lib/utils.ts`, and generated UI components go under `src/components/ui`.

Add a component with:

```sh
npx shadcn-vue add button
```

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Type-Check, Compile and Minify for Production

```sh
npm run build
```
