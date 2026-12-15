# Case Study No. 60 – FIXITHOSTEL – MINI PROJECT: HOSTEL MAINTENANCE COMPLAINT TRACKER

**Live app:** https://jiteshvishwakarma21.github.io/fixithostel/

FixItHostel replaces paper complaint slips. Residents raise a complaint from a form, and the maintenance team moves it from Open to In Progress to Resolved.

## Screenshots

**Complaint list**
![Complaint list](docs/screenshots/list.png)

**Add-complaint form (empty submission)**
![Form with validation messages](docs/screenshots/form.png)

**Status update**
![Maintenance view](docs/screenshots/status-update.png)

**Mobile view (360 px)**

<img src="docs/screenshots/mobile-resident.png" width="270" alt="Resident view on mobile"> <img src="docs/screenshots/mobile-maintenance.png" width="270" alt="Maintenance view on mobile">

## Tech info

- React (functional components, props, `useState`, `useEffect`, controlled form, lists), built with Vite
- Fetch API for `public/tips.json`
- localStorage for saved complaints
- Responsive CSS (grid, flexbox, media queries), no UI library
- Git and GitHub, with a GitHub Pages workflow

## Outcome

A working complaint tracker that meets the mini-project requirements. It is deployed on GitHub Pages and also runs locally:

```bash
npm install
npm run dev      # start the app
npm test         # test the validation and sorting rules
npm run build    # production build in dist/
```

To deploy, push to `main` and set **Settings → Pages → Source** to **GitHub Actions**. The `dist` folder also works on Netlify or Vercel.

## Task 1: Wireframe and component tree

```
Desktop (900 px and wider)                        Mobile (from 360 px)
+----------------------------------------------+  +--------------------+
| FixItHostel          [Resident][Maintenance] |  | FixItHostel        |
+----------------------------------------------+  | [Resident][Maint.] |
| 3 Open    1 In Progress    1 Resolved        |  +--------------------+
|                                              |  | 3 Open 1 Prog 1 Res|
| Raise a complaint   All complaints           |  | Raise a complaint  |
| +---------------+   +----------------------+ |  | +----------------+ |
| | Room          |   | [B-204] Electrical   | |  | | form           | |
| | Category      |   |  In Progress   High  | |  | +----------------+ |
| | Description   |   +----------------------+ |  | All complaints     |
| | Priority      |   | [A-107] Plumbing     | |  | +----------------+ |
| | [Submit]      |   |  Open          High  | |  | | list           | |
| +---------------+   +----------------------+ |  | +----------------+ |
| Tips                                         |  | Tips               |
|  - Tip 1                                     |  |  - Tip 1           |
|  - Tip 2                                     |  |  - Tip 2           |
|  - Tip 3                                     |  |  - Tip 3           |
+----------------------------------------------+  +--------------------+

Maintenance view: the form and list are replaced by
  Category [All]   Status [All]   Priority [All]
  [B-204] Electrical ...            Undo  [Mark resolved]
```

```
App                      state: complaints, view
├── Header               props: view, onViewChange
├── Counters             props: complaints
├── ComplaintForm        state: values, errors, saved   props: onAdd
│   └── Field            props: label, error, children
├── ComplaintList        props: title, complaints
│   └── ComplaintCard    props: complaint
├── MaintenanceView      state: filters                 props: complaints, onMove
│   ├── Field
│   └── ComplaintList    props: title, complaints, onMove
│       └── ComplaintCard   props: complaint, onMove
└── Tips                 state: tips, error
```

`Field`, `ComplaintList` and `ComplaintCard` are reused in both views. The fixed lists, validation and sorting are in `src/complaints.js`.

## Task 3: Test checklist

| # | Test case | Expected result | Result |
|---|-----------|-----------------|--------|
| 1 | Submit the empty form | Three messages, nothing saved | Pass |
| 2 | Room number `abc` | Room number message only | Pass |
| 3 | Description with only spaces | Description message | Pass |
| 4 | Submit a valid complaint | Added as Open, form cleared, "Complaint submitted." shown | Pass |
| 5 | Add complaints with mixed priorities | High, Medium, Low; oldest first within each | Pass |
| 6 | Start work, then Mark resolved | Status and all three counters change | Pass |
| 7 | Click Undo on a resolved complaint | Goes back to In Progress | Pass |
| 8 | Filter by category, status and priority together | Only complaints matching all three | Pass |
| 9 | Filters that match nothing | "No complaints to show." | Pass |
| 10 | Reload the page | Complaints and statuses are still there | Pass |
| 11 | `tips.json` missing | Error message in Tips, rest of the app works | Pass |
| 12 | Double-click Start work or Submit | Moves one step only; one complaint, no false errors | Pass (after fix) |
| 13 | Widths 360, 768 and 1440 px | No sideways scrolling in either view | Pass |

## Task 4: Demonstration notes

**Design decision: oldest first within a priority.** The brief asks for priority and then time, but not the direction. With newest first, an old complaint would keep sinking as new ones arrive. With oldest first, the one that has waited longest is always next.

**Bug fixed: double-click skipped a status.** "Start work" turns into "Mark resolved" in the same place, so a double-click hit both buttons and took a complaint from Open straight to Resolved. The browser numbers the clicks in `event.detail`, so `ComplaintCard` now ignores the second click of a double-click.

## Analytical questions

**Q1. Justify where you placed each piece of state in the component tree.**

Each piece of state is in the lowest component that covers everyone who uses it.

- `complaints` is in `App` because the counters, the form and both lists need it.
- `view` is in `App` because `Header` changes it and `App` uses it to choose the screen.
- `values`, `errors` and `saved` are in `ComplaintForm`. No other component needs a half-filled form.
- `filters` is in `MaintenanceView`, which shows the filter controls and passes the filtered list down.
- `tips` and `error` are in `Tips`, the only component that shows them.

The counts, the sorted list and the filtered list are not state. They are calculated from `complaints` on each render, so they cannot disagree with it.

**Q2. How does your app keep localStorage and React state in sync?**

React state is the main copy and localStorage is the saved copy.

1. On the first render, `useState(() => ...)` reads localStorage once. If nothing is saved yet, it starts with an empty list.
2. After every change, a `useEffect` that depends on `[complaints]` writes the whole list back.

All changes go through `setComplaints`, so the saved copy is always updated.

**Q3. What are the main limitations of your solution, and how would you improve it with a real backend?**

| Limitation now | With a backend |
|----------------|----------------|
| Data stays in one browser, so a resident's phone and the warden's computer do not share it | REST API (Node and Express) with a shared database |
| Two tabs open together do not update each other, and the last one to save wins | Both tabs load from the same server |
| Clearing browser data deletes all complaints | Database with backups |
| Anyone can open the Maintenance view | Login with resident and maintenance roles, checked on the server |
| Validation runs only in the browser | Repeat the validation on the server |
| Ids are the list length plus one, so two people could get the same one | Ids created by the database |
| No alert when a status changes | Email or push notification to the resident |
