# TaskMaster Pro — QA Fixes

## Changes in this update

1. **Registration greeting:** newly registered users see `Welcome, [name]`; returning logins and restored sessions see `Welcome back, [name]`.
2. **Pomodoro setup first:** choosing a focus task opens a session planner. The countdown stays stopped until the user selects **Start focus session**.
3. **Automatic focus/break sequence:** the planner uses total session time, focus interval, short break, long break and long-break frequency. It previews focus minutes and break counts before starting, then automatically advances between focus and break phases. Pause, resume and end-session controls are available.
4. **180-minute example:** 25-minute focus intervals, 5-minute short breaks, a 15-minute long break after every 4 focus intervals results in 5 breaks (4 short + 1 long) and 145 focus minutes, totalling exactly 180 minutes.
5. **Task categories:** Study, Assignment, Revision, Reading and Project are focus categories. Personal, Fitness and Errand are not. The category is stored in MongoDB and can be changed while editing a task. Older tasks without a category are treated as Personal so a Pomodoro button is not shown by default.
6. **Completed tasks:** existing behaviour is retained. The All view includes completed tasks at the bottom with a strikethrough; Active hides them; Done shows them.
7. **Soft-deleted tasks and reports:** soft-deleted task documents remain in MongoDB to support Undo. Monthly report detail rows now include tasks created, completed or deleted during the selected month, with a Deleted label and deletion date. Deleted tasks are shown separately from active task totals/completion rate; previously earned XP and streak history remain included. New deletions record `deletedAt`; older soft-deleted records use their prior `updatedAt` timestamp as a best-effort deletion date.
8. **Focus planner modal scrolling:** the planner now has a viewport-bounded, internally scrollable dialog. The page behind it is locked against scrolling while the dialog is open, and Escape closes the planner.
9. **Documentation and tests:** README setup guidance and a CodeZero evidence template were added. Five unit tests cover the Pomodoro planner.

## Validation performed in this environment

- `node --check server/server.js` — passed.
- Babel JSX parser on `client/vite-project/src/App.jsx` and `src/main.jsx` — passed.
- `node --test tests/pomodoro.test.js` — 5 tests passed.
- Focus planner modal JSX parsing — passed; verify scrolling in the Windows browser.
- Vite production build — not verified here. The uploaded `node_modules` were Windows-installed; the Linux build process lacked Rollup's Linux optional binary. A fresh dependency installation in the user's Windows environment is needed for a reliable build check.
- `npm audit` — could not retrieve the npm advisory database in this environment because the npm registry DNS request failed. Run `npm audit` locally and review the advisory output; do not use `npm audit fix --force` without checking breaking changes.
- MongoDB end-to-end workflow — not run in this environment because it cannot access the user's local MongoDB instance. Run the manual checklist on the local machine.

## Required manual checks before submission

- Register a fresh test account and check the greeting.
- Log out and log back in; check the returning-user greeting.
- Create Study and Fitness tasks and compare their available actions.
- Edit an older task and change its category.
- Select 180 minutes using the 3h preset or type 180; verify the preview says 180 minutes and 145 focus minutes with 4 short + 1 long break. Also test 90 minutes and verify it says 90 minutes with 75 focus minutes and 3 short breaks.
- Let a short test session run through focus → break → focus, and test pause/resume/end.
- Complete a task and verify All / Active / Done views.
- Soft-delete a completed task, check Undo, and inspect the month report. Confirm it appears with a Deleted label and the XP/streak already earned remain visible.
- Confirm your MongoDB database still contains your previous user and task records.


## Monthly report archived-task consistency fix

- Monthly summary and detailed task list now use the same report scope: tasks created, completed, or archived during the selected month (plus currently open tasks for the current month).
- `completedTasks`, `highPriorityCompleted`, XP and streaks count completions in the selected month even if the task was archived later.
- `deletedTasks` counts archived records included in the report, and downloaded report rows explicitly label archived tasks and show their archive timestamp.
- This prevents historical completed tasks from appearing in the detail list while the summary incorrectly reports zero completions.
