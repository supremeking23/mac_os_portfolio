---
name: location-store
description: Implement the Location Store chapter of the JavaScript Mastery macOS portfolio tutorial using Zustand and Immer. Manages Finder's active folder/location independently from window lifecycle state.
---

# Location Store — Tutorial Baseline Skill

## Mission

Implement the **Location Store** chapter of the JavaScript Mastery macOS-style portfolio tutorial in the existing repository.

- Tutorial: https://www.youtube.com/watch?v=j9ZD_hlyHOA
- Chapter checkpoint: **02:16:25** (`t=8185s`)
- Transcript segment supplied by the user: **02:16:29–02:22:00**
- Next chapter: **Finder**, beginning immediately after the Location Store lesson (approximately 02:22:02).

The goal is to reproduce the store and location-data foundation described in the supplied transcript. Do not implement the Finder UI in this milestone.

## Source of truth

Use the user's supplied transcript as the primary source for the tutorial's requirements. The transcript establishes:

1. A second Zustand store is created for Finder location state.
2. The store tracks the current directory/folder context being viewed in Finder.
3. It manages content/navigation state, not whether the Finder window is open or where it is positioned.
4. Location metadata is defined separately as a `locations` object in the project's constants.
5. Initial locations include `work`, `about`, `resume`, and `trash`.
6. Location objects include `id`, `type`, `name`, `icon`, `kind`, and `children`.
7. The `work` folder contains project entries; project metadata can include icon, kind, position/display placement, and potentially nested children.
8. A `DEFAULT_LOCATION` constant points to `locations.work`.
9. The store's initial `activeLocation` is `DEFAULT_LOCATION`.
10. `setActiveLocation(location = null)` updates `state.activeLocation` to the supplied location.
11. `resetActiveLocation()` restores `state.activeLocation` to `DEFAULT_LOCATION`.
12. The store is created with Zustand `create` and the Immer middleware.
13. The store is exported as the default export.
14. It must remain separate from the existing Window Store so folder context survives Finder window close/reopen operations and can be reused by other components later.

Do not infer additional requirements beyond this list unless they are already present in the repository.

## Conceptual responsibility

Keep two independent state domains:

### Window Store

Owns window lifecycle and desktop presentation, including:

- whether a window is open or closed;
- window position and dimensions;
- z-index/focus/stacking;
- minimize and maximize/restore state;
- window animations and related visual behavior.

### Location Store

Owns Finder content/navigation context, including:

- the currently active location/folder object;
- changing the active location;
- resetting to the default location;
- access to the folder hierarchy represented by the `locations` constants.

Do not move window lifecycle or geometry state into the Location Store. Do not move Finder's active folder selection into the Window Store.

The Location Store's state should remain available when Finder is closed and reopened during the same application session. This means separating it from the window lifecycle; do not add browser storage persistence (localStorage/sessionStorage/database) unless the tutorial or user separately requests it.

## Project discovery before editing

Before modifying files:

1. Inspect the repository tree and current Git status/diff. Preserve the user's uncommitted work.
2. Inspect the existing Window Store and understand its conventions.
3. Inspect the existing Zustand and Immer versions in `package.json` and the lockfile.
4. Inspect the existing `store/` directory and naming/export conventions.
5. Inspect the existing constants module (the transcript refers to `locations` coming from constants).
6. Check whether the location metadata already exists. Reuse and extend existing definitions rather than creating duplicate `locations` objects.
7. Inspect existing icon conventions and project metadata shapes where available.
8. Report a concise plan and any schema gaps before making broad changes.

Do not upgrade dependencies or introduce a new state-management library. Use the project's installed Zustand/Immer APIs and version-compatible import syntax.

## Location data

The transcript describes a `locations` object containing at least these top-level entries:

- `work`
- `about`
- `resume`
- `trash`

Each location has metadata including:

- `id`
- `type`
- `name`
- `icon`
- `kind`
- `children`

The `work` location has child project entries. The transcript mentions a Nike e-commerce application as an example project and says project entries can have additional metadata such as icon, kind, position/display placement, and their own children.

Implementation rules:

1. Inspect the repository's existing constants and project data before defining or changing this object.
2. Follow the tutorial's actual schema if the relevant definitions are present in the repository or supplied by the user.
3. Preserve existing project/location content and naming where it is already established.
4. Do not invent detailed project descriptions, technologies, URLs, IDs, icon names, coordinates, or nested content.
5. Do not assume every location has the same children or that every child is a project.
6. Keep the location hierarchy as static constants for this chapter; do not add an API, database, CMS, or dynamic content-management system.
7. If a required field or exact data definition is not recoverable from the repository or transcript, use the smallest type-safe structure consistent with existing code and clearly report the assumption. Ask the user if the missing information materially changes behavior.

The transcript does not provide the full literal `locations` object or the exact type values. Do not claim the example hierarchy in the transcript is the complete source data.

## Store implementation

Create the Location Store in the existing store directory, following the tutorial's filename convention `location.js` where compatible with the repository. If the project uses TypeScript or a different established extension, follow the repository convention while keeping the same responsibility.

The store should implement:

- `DEFAULT_LOCATION`, pointing to `locations.work`;
- initial `activeLocation: DEFAULT_LOCATION`;
- `setActiveLocation(location = null)`, updating `state.activeLocation` to the supplied value;
- `resetActiveLocation()`, restoring `state.activeLocation` to `DEFAULT_LOCATION`;
- Zustand `create` with the Immer middleware;
- a default export for the Location Store.

Illustrative shape only; adapt imports, file extensions, types, and middleware syntax to the installed project versions:

```js
import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import { locations } from "../constants";

const DEFAULT_LOCATION = locations.work;

const useLocationStore = create(
  immer((set) => ({
    activeLocation: DEFAULT_LOCATION,

    setActiveLocation: (location = null) =>
      set((state) => {
        state.activeLocation = location;
      }),

    resetActiveLocation: () =>
      set((state) => {
        state.activeLocation = DEFAULT_LOCATION;
      }),
  })),
);

export default useLocationStore;
```

Important:

- This is a reconstruction from the transcript, not a verbatim copy of the instructor's source.
- Verify whether the installed Zustand version exports `immer` from `zustand/middleware/immer` or requires a different compatible import.
- Keep the store API names and semantics aligned with the transcript unless the existing project has a compelling compatibility constraint. If names must differ, explain why.
- `setActiveLocation` defaults its argument to `null`; do not silently replace this with an unrelated navigation API.
- Do not add extra store actions such as `pushLocation`, `goBack`, `goForward`, `setBreadcrumbs`, or `searchLocations` in this chapter.

## Explicitly out of scope

Do not implement these in the Location Store chapter:

- Finder UI or Finder window layout;
- sidebar, toolbar, grid/list views, or file previews;
- folder double-click behavior;
- breadcrumb navigation;
- search/filtering;
- navigation history or back/forward actions;
- drag-and-drop file management;
- file upload/download;
- localStorage/sessionStorage persistence;
- GPS/geolocation or maps;
- API/database/CMS integration;
- new project showcase entries;
- changes to Safari or Resume UI.

The transcript mentions breadcrumbs, search filtering, and location history as possible future scalability benefits. It does **not** implement those features in this chapter. Do not add them now.

## Acceptance criteria

The milestone is complete only when all applicable checks pass:

### Data definitions

- [ ] A `locations` object is available from the project's constants module.
- [ ] It contains the tutorial's top-level locations: `work`, `about`, `resume`, and `trash`.
- [ ] Location entries contain the metadata fields required by the tutorial and repository.
- [ ] The `work` location has the existing/verified project child entries.
- [ ] No invented project details or unsupported metadata have been added.

### Location Store

- [ ] A separate Location Store exists in the store directory.
- [ ] It uses the installed Zustand `create` API.
- [ ] It uses the installed/version-compatible Immer middleware.
- [ ] `DEFAULT_LOCATION` points to `locations.work`.
- [ ] Initial `activeLocation` equals `DEFAULT_LOCATION`.
- [ ] `setActiveLocation(location = null)` updates `activeLocation` to the provided location.
- [ ] `resetActiveLocation()` restores `activeLocation` to `DEFAULT_LOCATION`.
- [ ] The store is default-exported and follows repository conventions.

### Separation and regression

- [ ] The Location Store does not own window open/close, geometry, z-index, focus, minimize, maximize, or animation state.
- [ ] The existing Window Store is not unnecessarily refactored or coupled to the Location Store.
- [ ] Active folder context remains unchanged when the Finder window is closed and reopened during the same app session.
- [ ] No Finder UI or future navigation features have been implemented prematurely.
- [ ] Existing HOC, Safari, and Resume functionality remains intact.
- [ ] Relevant build, lint, and type-check commands pass, or pre-existing failures are clearly separated from new regressions.
- [ ] The implementation has been reviewed against the supplied transcript.

Do not mark a criterion complete unless it has actually been verified.

## Implementation workflow

1. **Orient:** inspect current stores, constants, package versions, and Git status.
2. **Plan:** identify the exact files to create or update; call out any missing location metadata.
3. **Implement data:** create or update the `locations` constants only as required by the transcript and verified repository data.
4. **Implement store:** create the independent Zustand/Immer Location Store with the three specified state/action elements.
5. **Explain:** describe the separation between window state and Finder location state.
6. **Verify:** run the available build/lint/type-check checks and any focused store tests.
7. **Pause:** report the results and wait for the user's confirmation before starting the Finder chapter.

Do not automatically proceed to Finder.

## Communication style

- The user communicates in English and Taglish. Respond naturally and explain technical concepts clearly.
- Explain Zustand, Immer, and separation of concerns in the context of the actual code.
- Clearly distinguish transcript requirements from assumptions made because exact source code was not provided.
- Do not claim to have copied the instructor's exact code when only the transcript is available.

## Suggested Copilot prompt

> Use the `/location-store` skill. We are implementing the Location Store chapter at 02:16:25 of the JavaScript Mastery macOS portfolio tutorial. Use the transcript requirements in the skill. First inspect the existing repository, Git status, Window Store, Zustand/Immer versions, store directory, and constants module. Define or reuse the `locations` metadata for work, about, resume, and trash, then create a separate Zustand/Immer Location Store with `DEFAULT_LOCATION = locations.work`, `activeLocation`, `setActiveLocation(location = null)`, and `resetActiveLocation()`. Keep window lifecycle state separate. Do not build Finder UI or add breadcrumbs, search, history, persistence, or other enhancements yet. Do not invent project metadata. Run relevant checks, explain the changes, and wait for my confirmation before proceeding to Finder.
