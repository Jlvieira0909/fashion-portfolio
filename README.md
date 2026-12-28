# Isadora Meyer: fashion portfolio

Portfolio site built with Next.js, React, TypeScript and CSS Modules, available in Portuguese and English.

## Running

```bash
npm install
npm run dev
```

## Where things live

| Path | Content |
| --- | --- |
| `app/data/profile.ts` | bio, education, skills and contact links |
| `app/data/projects.ts` | the projects, their texts and photos |
| `app/i18n/translations.ts` | interface texts (buttons, titles, labels) |
| `app/components/` | page, project list, slider, photo table and language toggle |
| `app/styles/` | one CSS Module per component |
| `public/projects/` | project photos, one folder per project |
| `public/cutouts/` | textures and collage pieces |

Every visible text has a `pt` and an `en` version. Portuguese is the default and the visitor's choice is saved in the browser.
