# Control Room

A responsive dashboard and hands-on gallery of interface controls, built with
React, Vite, and Mantine.

## Run locally

```sh
npm install
npm run dev
```

Open the local URL printed by Vite (by default, `http://localhost:5173`).

The dashboard includes Overview, Components, Analytics, Team, and Settings
pages. The component gallery includes button variants, form inputs, selection
controls, feedback states, tabs, and a team table. Search the category names to
filter the gallery; the slider, tabs, settings, and invite dialogs are
interactive.

The dashboard shows a brief branded preloader on first load and during page
changes. Motion effects are reduced when the operating system requests reduced
motion.

Mantine's base stylesheet is imported once in `src/main.jsx` so its controls
are styled consistently across every page. Add new pages inside the existing
`MantineProvider` and keep using Mantine components for consistent styling.
