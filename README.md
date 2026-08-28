# PathwayOS

Mac-like application packets for college and career planning. Drag files into a
school, keep required documents locked, and see why each school matched.

**React 19 · TypeScript (strict) · Vite 8 · Tailwind CSS 4 · dnd-kit · Zustand ·
Vitest · Playwright**

![Dragging Resume into Stanford while the required transcript stays in Home](docs/demo.gif)

Required files cannot be deleted or moved out of their folder. Open a second
pane and drag a resume into a school packet.

![Two panes: Home on the left, a Stanford packet on the right](docs/screenshot.png)

---

## Why this repo was empty

The GitHub repo was created on 13 Aug 2026 with a description, and a local
clone was made the next day. A commit message was drafted
(`initialize PathwayOS with foundation, recommendation engine and documentation`)
but **no files were ever staged or pushed**. GitHub stayed at size 0. This
branch puts the intended foundation on GitHub.

---

## Author

### Alghisi Alessandro Paolo

Senior Software Engineer · Cluj-Napoca, Romania

**Twice a Google Software Engineering Intern** — Chrome (Kitchener / Waterloo)
and Logs (Mountain View). At Chrome I shipped pinch-to-zoom for the PDF plugin
into Chromium
([codereview.chromium.org/1881603002](https://codereview.chromium.org/1881603002)).

|          |                                                                    |
| -------- | ------------------------------------------------------------------ |
| GitHub   | [github.com/alexalghisi](https://github.com/alexalghisi)           |
| LinkedIn | [linkedin.com/in/alghisi](https://www.linkedin.com/in/alghisi)     |
| Location | Cluj-Napoca, Romania · open to remote / EU / US-friendly timezones |

---

## Features

| Feature                  | Notes                                                           |
| ------------------------ | --------------------------------------------------------------- |
| Finder-like window       | Traffic lights, matches sidebar, compact list rows              |
| School matches           | Pure ranking function with explainable reasons, not a black box |
| Required documents       | Cannot be deleted or moved out of their folder                  |
| Dual panes               | Drag a resume from Home into Stanford while Recs stays open     |
| Keyboard drag and drop   | Space to lift, arrows to move, Space to drop, Escape to cancel  |
| Create / rename / delete | Validated with React Hook Form and Zod                          |

## Getting started

Requires Node 22 or newer.

```bash
npm install
npm run dev          # http://localhost:5174
```

### Everything the CI runs

```bash
npm run typecheck
npm run lint
npm run format:check
npm run test
npm run e2e
npm run build
```

Before the first `npm run e2e`:

```bash
npx playwright install chromium
```

## Architecture

```
src/
├── lib/recommend.ts     Pure school ranking + reasons (no React)
├── lib/tree.ts          Move, reorder, delete, cycle and required-file rules
├── store/               Zustand: packets, selection, dialogs
├── components/FileExplorer/  dnd-kit panes, rows, Mac window chrome
└── types.ts
```

`lib/recommend.ts` and `lib/tree.ts` know nothing about the UI. Illegal moves
are rejected in the tree layer, then the store toasts. Required files are a
`mandatory` flag on `FileNode`.

```ts
export type DropData =
  | { kind: "row"; node: FileNode; paneId: string }
  | { kind: "crumb"; folderId: string | null; paneId: string }
  | { kind: "pane"; folderId: string | null; paneId: string };
```

## License

MIT · © Alghisi Alessandro Paolo
