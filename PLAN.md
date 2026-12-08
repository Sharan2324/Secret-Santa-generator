# Secret Santa Simulator — build plan

## Goal
Create a polished, self-contained browser app that helps a group run a Secret Santa draw without exposing every assignment on one screen.

## User flow
1. Enter one participant per line (or load a sample group).
2. Review the participant count and fix any invalid roster entries.
3. Draw a shuffled assignment in which nobody gets themselves.
4. Pass the device around and reveal one recipient at a time, with a deliberate hide/continue step between people.
5. Start over to run a fresh draw.

## Scope and behavior
- Use plain HTML, CSS, and JavaScript so the project runs locally without dependencies or a build step.
- Normalize whitespace, ignore blank lines, and reject duplicate names (case-insensitive) and rosters with fewer than two people.
- Generate a uniformly shuffled permutation, retrying when any participant is assigned to themselves. Since this app requires at least two participants, valid draws are always possible.
- Keep assignments in memory only; never show the full mapping in the interface or save it to local storage.
- Add clear empty, validation, ready, reveal, and completed states; support keyboard use and smaller screens.

## Visual direction
- Warm paper-and-evergreen holiday palette, editorial serif display type, restrained cranberry accents, small snowflake details, and clear high-contrast controls.
- Center the app in a responsive card with a strong step indicator and a discreet privacy reminder.

## Files
- `index.html`: semantic app structure and interaction markup.
- `styles.css`: responsive visual design, focus states, and reduced-motion support.
- `app.js`: roster validation, fair draw, and private reveal flow.
- `PLAN.md`: this implementation plan.

## Completion check
- Open the page directly in a modern browser and confirm the full flow works for a valid group, invalid/duplicate names, sample data, and repeated draws.
