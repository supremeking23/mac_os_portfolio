---
name: contact
description: Implement the Contact window and the focused Location Store bug fix from the JavaScript Mastery macOS portfolio tutorial.
---

# Contact Window — Tutorial Baseline

## Mission

Implement the Contact chapter from https://www.youtube.com/watch?v=j9ZD_hlyHOA, beginning at 02:45:11 (`t=8711s`). The supplied transcript covers 02:45:05–02:52:55.

This milestone has two phases:

1. Implement the Contact window.
2. Inspect and, if still present, fix the `setActiveLocation` undefined-argument bug identified during the tutorial's code review.

Do not add unrelated enhancements.

## Source-of-truth requirements

### Contact window

The transcript requires:

- Create `contact.jsx` in the existing Windows directory, following repository naming conventions.
- Export Contact through the Windows index/barrel.
- Import/register it in `App.jsx`.
- Use a header container with `id="window-header"` and an `h2` title of `Contact Me`.
- Wrap the component with the existing `WindowWrapper` using key `contact`.
- Include a body container using the project's spacing conventions (the tutorial uses `p-5 space-y-5`).
- Display a profile/avatar image from the user's own existing image assets, approximately `w-20 rounded-full`.
- Display a heading such as `Let's connect` and a short introductory paragraph.
- Render social cards dynamically from `socials` in the constants module.
- Each social item has `id`, `bg`, `link`, `icon`, and `text`.
- Map each item to an `li` keyed by `id`, apply `bg` as its background color, and render an anchor using `link`.
- External links use `target="_blank"` and `rel="noopener noreferrer"`, with `title={text}`.
- Render the icon using `icon` as its source, `text` as alt text, and the tutorial's `size-5` styling. Display `text` as the social label.
- Include `WindowControls` with target `contact`. The instructor explicitly adds these after noticing they were missing.
- Add the user's email address as a contact detail, using a `mailto:` link if a real address is available.
- Both the top navigation Contact hyperlink and the bottom Contact section should open/focus the same Contact window.

### Location Store bug fix

The transcript identifies this unsafe implementation:

```js
setActiveLocation: (location = null) =>
  set((state) => {
    state.activeLocation = location;
  }),
```

Calling `setActiveLocation()` without an argument sets `activeLocation` to `null`, which can break Finder code that reads `activeLocation.children`.

The tutorial's correction is:

```js
setActiveLocation: (location) =>
  set((state) => {
    if (location === undefined) return;

    state.activeLocation = location;
  }),
```

Inspect the current store and every call site first. Apply this minimal correction only if the bug remains. Preserve explicit valid location updates. Do not silently reset to the default location when the argument is omitted; ignore the undefined call as shown in the tutorial.

## Project discovery before editing

1. Inspect repository tree and Git status/diff. Preserve uncommitted user work.
2. Inspect the top navigation Contact hyperlink and bottom Contact section.
3. Inspect Windows index/barrel, `App.jsx`, `WindowWrapper`, and `WindowControls`.
4. Inspect constants and determine whether a `socials` array already exists.
5. Inspect existing user profile/avatar image assets.
6. Inspect existing verified social/profile URLs and email in repository data.
7. Inspect Location Store and all `setActiveLocation` call sites.
8. Inspect Finder's use of `activeLocation`.
9. Follow current CSS/Tailwind and window conventions.

Report a concise plan and missing personal assets/contact details before broad changes.

## Personal data integrity

- Reuse an existing compatible `socials` array or create the smallest constants definition matching the tutorial's fields.
- Use only social URLs and email addresses supplied by the user or confirmed in the repository.
- Do not copy the instructor's Twitter, LinkedIn, website, email, or `Adrien.jpeg`.
- Do not infer an email or LinkedIn URL.
- The user's existing GitHub project links are not sufficient proof of a GitHub profile URL unless the repository confirms it.
- If no avatar exists, ask the user to provide one or omit the image until supplied. Never use a stock portrait or instructor photo.
- Omit unknown social links rather than inventing them.
- Keep social cards data-driven.

## Contact implementation details

- Create the Contact component in the existing Windows directory.
- Use the existing component/export conventions.
- Export it through the Windows index and register it in `App.jsx`.
- Wrap it with `WindowWrapper` using `contact`.
- Header: `id="window-header"`, title `Contact Me`.
- Include `WindowControls` target `contact`.
- Render the user's actual avatar if available, circular and approximately 20px wide.
- Render a short connection heading and introductory paragraph.
- Map over `socials`; use `id`, `bg`, `link`, `icon`, and `text`.
- Open external links safely in a new tab.
- Render a real email address as a `mailto:` link if available.
- Wire both the top navigation and bottom Contact section to the same `openWindow("contact")` behavior, adapting to the actual Window Store API.
- Preserve existing layout and styling; make only minimal wiring changes.

## Location Store correction

- Inspect the current `setActiveLocation` implementation.
- If it still defaults `location` to `null`, remove that default.
- Add `if (location === undefined) return;` inside the Immer setter callback, following the transcript.
- Inspect all call sites for omitted arguments.
- Fix only genuinely erroneous call sites.
- Confirm explicit valid location arguments still update `activeLocation`.
- Confirm Finder continues to have a valid active location during normal use.
- Do not add unrelated validation, state fields, or navigation actions.

## Explicitly out of scope

Do not add contact forms, backend email services, calendar booking, chat widgets, messaging integrations, analytics, QR codes, or new window-management logic. Do not invent personal data or perform a broad application refactor. Report unrelated review findings separately rather than silently expanding scope.

## Acceptance criteria

### Contact

- [ ] Contact component exists in Windows.
- [ ] Exported through Windows index/barrel and registered in `App.jsx`.
- [ ] Wrapped with `WindowWrapper` key `contact`.
- [ ] Header has `id="window-header"` and title `Contact Me`.
- [ ] `WindowControls` target is `contact`.
- [ ] User's real avatar is used if available; no fake photo is substituted.
- [ ] Introductory heading and paragraph render.
- [ ] Social cards are dynamically mapped from constants.
- [ ] Social cards use the five specified fields correctly.
- [ ] External links use `_blank` and `noopener noreferrer`.
- [ ] Only verified user profile URLs are included.
- [ ] Real email is shown as a `mailto:` link if available.
- [ ] Top navigation Contact entry opens/focuses the Contact window.
- [ ] Bottom Contact section opens/focuses the same window.

### Location Store

- [ ] Current implementation and call sites inspected.
- [ ] `setActiveLocation` no longer defaults to `null`, if the bug was present.
- [ ] Calling with `undefined` does not overwrite the active location.
- [ ] Passing a valid location still updates the active location.
- [ ] Finder continues to work with a valid active location.

### Regression

- [ ] Existing HOC/window controls remain functional.
- [ ] Safari, Resume, Finder, Text Viewer, and Image Viewer remain functional.
- [ ] Build/lint/type-check pass, or pre-existing failures are distinguished.
- [ ] Both Contact entry points open the same window.
- [ ] Final diff contains no unrelated changes.

Do not mark a criterion complete unless verified.

## Workflow

1. Inspect Git status, Contact entry points, constants, assets, window registration, Location Store, and call sites.
2. Report planned files and missing user-supplied contact details.
3. Implement Contact and wire both entry points.
4. Run build/lint/type-check and test the window.
5. Inspect and minimally fix the Location Store issue if still present.
6. Verify valid and undefined `setActiveLocation` behavior.
7. Review the final diff and report verified criteria.
8. Stop and wait for the user's confirmation before the next chapter.

## Suggested Copilot prompt

> Use the `/contact` skill. Implement the Contact Window chapter from the JavaScript Mastery macOS portfolio tutorial (02:45:11–02:52:55), then perform the focused Location Store correction. First inspect Git status, Contact entry points, constants/socials, profile assets, Windows registration, WindowWrapper, WindowControls, Location Store, and every `setActiveLocation` call site. Build the Contact window with `WindowWrapper("contact")`, `Contact Me` header, WindowControls target `contact`, a real user avatar if available, intro text, and social cards mapped from constants. Wire both top navigation and bottom Contact section to the same window. Use only verified profile URLs and email; do not invent personal details or use the instructor's photo. Then inspect whether `setActiveLocation` still defaults to null; if so, remove the default and ignore undefined as shown in the skill, preserving valid updates. Run relevant checks, inspect the final diff, report verified criteria, and wait for my confirmation before proceeding.
