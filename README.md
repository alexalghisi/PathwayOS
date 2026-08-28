# Meridian

Counselor caseload for college and career readiness. See who is blocked, why a
school fits, and keep required documents in the packet.

Built as a senior sample for a SchooLinks-shaped product: districts need
**caseload triage**, **explainable recommendations**, and **application tracking**
— not another chatbot.

**React 19 · TypeScript (strict) · Vite 8 · Tailwind CSS 4 · dnd-kit · Zustand ·
Vitest · Playwright**

![Caseload triage, then dragging Resume into Stanford while the required transcript stays put](docs/demo.gif)

Incomplete packets sort first. Double-click a student to open their Finder-like
packet. Required files cannot be deleted or moved out of their folder.

![Maya’s packet in dual panes: required transcript stays at Home, Stanford is open on the right](docs/screenshot.png)

---

## Why this exists (SchooLinks)

[SchooLinks](https://www.schoolinks.com/) is the K–12 college and career
readiness platform counselors actually use: caseloads, course planning,
applications, work-based learning, and AI that drafts work staff still approve.

Meridian is a **thin, honest slice** of that job:

| SchooLinks need                       | What Meridian shows                                      |
| ------------------------------------- | -------------------------------------------------------- |
| Who needs attention before you ask    | Caseload sorted by missing required documents            |
| Why this college                      | Fit % with a reason string, not a black box              |
| Application tracking                  | Dual-pane packets, drag to file, required docs stay put  |
| AI that stays in the workflow         | Deterministic next actions (no extra model, no new deps) |
| A game older hands will actually play | **Desk** — Klondike loop, mouse-first, no countdown      |

The GitHub repo is still `PathwayOS`. The product name on the window is
**Meridian**.

---

## Author

### Alghisi Alessandro Paolo

Senior Software Engineer · Cluj-Napoca, Romania

**Twice a Google Software Engineering Intern** — Chrome (Kitchener / Waterloo)
and Logs (Mountain View).

|          |                                                                                         |
| -------- | --------------------------------------------------------------------------------------- |
| GitHub   | [github.com/alexalghisi](https://github.com/alexalghisi)                                |
| LinkedIn | [linkedin.com/in/alghisi](https://www.linkedin.com/in/alghisi)                          |
| Email    | [alessandro@onlineparentingprograms.com](mailto:alessandro@onlineparentingprograms.com) |
| Location | Cluj-Napoca, Romania · open to remote / EU / US-friendly timezones                      |

**Hiring?** Open an issue, message me on LinkedIn, or email
[alessandro@onlineparentingprograms.com](mailto:alessandro@onlineparentingprograms.com).
I am open to strong full-time and contract roles.

---

## Getting started

Requires Node 22 or newer.

```bash
npm install
npm run dev          # http://localhost:5174
```

Open the Mac window. **Caseload** is the home screen. **Packet** is the
drag-and-drop explorer. **Desk** is a calm filing round for a desktop, not a
phone: no timer, large rows, file Resume and SAT into a school. Required
documents stay put. New deal to play again.

```bash
npm run typecheck
npm run lint
npm run format:check
npm run test
npm run e2e
npm run build
```

---

## Architecture

Same split as the packet explorer this branch already had. New code is pure
caseload ranking that **reuses** `lib/tree.ts` (required files) and
`lib/recommend.ts` (fit scores). Switching students writes the open packet
back into `packets` so edits survive. A **Desk** deal is a seed copy: leaving
Desk restores the student packet, so a round never overwrites caseload work.
The sidebar **Meeting brief** is a deterministic draft (SchooLinks Sage’s job)
with no extra model.

```
src/
├── lib/caseload.ts      Advisees, missing required ids, next actions
├── lib/desk.ts          Deal copy, loose-at-home, streak scoring
├── lib/contact.ts       Author block used under the window
├── lib/recommend.ts     Explainable school ranking
├── lib/tree.ts          Move / delete / cycle / mandatory rules
├── store/               Zustand: screen, focused advisee, packet tree
└── components/FileExplorer/
    ├── CaseloadBoard.tsx
    └── (existing dnd-kit panes and rows)
```

No new npm dependencies. Illegal packet moves still die in `partitionMovable`.

## License

MIT · © Alghisi Alessandro Paolo
