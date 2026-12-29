---
name: finder
description: Implement the Finder application chapter of the JavaScript Mastery macOS portfolio tutorial, including dynamic sidebar navigation, active folder contents, reusable list rendering, and file-type-based item opening.
---

# Finder — Tutorial Baseline Skill

## Mission

Implement the **Finder** chapter of the JavaScript Mastery macOS-style portfolio tutorial in the existing repository.

- Tutorial: https://www.youtube.com/watch?v=j9ZD_hlyHOA
- Chapter begins: **02:22:09** (`t=8529s`)
- User-provided transcript covers: **02:22:09–02:37:28**
- The transcript ends as the instructor transitions to separate text and image viewers. Those viewers are out of scope for this chapter.

The goal is to reproduce the Finder UI, navigation, content rendering, and item-opening dispatch described in the transcript. Do not add enhancements beyond the tutorial baseline.

## Source of truth

Use the user's supplied transcript (02:22:09–02:37:28) as the primary source for tutorial behavior.

The transcript establishes these requirements:

1. Create a Finder window component in the existing Windows directory, named `Finder` (the tutorial uses `finder.jsx`; follow repository extension conventions).
2. Export it through the Windows index and import/register it in `App.jsx`, near the existing Resume window registration.
3. Wrap the Finder component with the existing `WindowWrapper` HOC using the window key `"finder"`.
4. The Finder window header contains the existing `WindowControls` with target `"finder"` and a search icon from the project's existing `lucide-react` dependency.
5. The Finder body has a white, full-height content area and a sidebar.
6. The sidebar has two lists/sections: **Favorites** and **Work**.
7. Favorites are generated from `Object.values(locations)` and include the top-level locations (work, about, resume, trash, and any other verified locations).
8. Clicking a favorite calls `setActiveLocation(item)` from the Location Store.
9. Each sidebar item renders its icon and name. The selected item receives an active CSS class; non-selected items receive the inactive class.
10. The tutorial uses `clsx` to conditionally compose the active/inactive class names.
11. The Work sidebar list is generated from `locations.work.children`.
12. The duplicated list JSX is refactored into a reusable `renderList(name, items)` function and used for both Favorites and Work.
13. The main content area renders `activeLocation.children`.
14. Each content item uses its `position` field for its CSS class and displays its icon and name.
15. Clicking a content item calls `openItem(item)`.
16. `openItem` handles PDF files by opening the existing Resume window through the Window Store.
17. `openItem` handles folders by calling `setActiveLocation(item)`.
18. `openItem` handles `fig` and `url` file types by opening the item's `href` in a new browser tab/window.
19. Other file types open a generic window whose key is based on the item's `fileType` and `id`, passing the item data to the window-opening action.
20. The transcript ends by introducing text and image viewers as the next implementation task. Do not implement those viewers here.

## Architecture and responsibility

Finder composes existing application capabilities. It should not recreate them.

- **Window Store:** window lifecycle, open/close, focus, z-index, position, minimize, maximize/restore, and related desktop behavior.
- **Location Store:** active Finder location/folder and location navigation.
- **WindowWrapper:** shared window chrome and lifecycle integration.
- **Resume window:** renders the actual resume PDF.
- **Finder:** displays locations and their children, changes the active location, and dispatches item-opening behavior based on item metadata.

Do not move window lifecycle state into the Location Store. Do not duplicate PDF rendering inside Finder.

## Project discovery before editing

Before changing files:

1. Inspect repository tree and Git status/diff. Preserve all uncommitted user work.
2. Inspect the completed Location Store implementation and the actual exported store API.
3. Inspect the `locations` constants and their exact data shape, including top-level entries and `work.children`.
4. Inspect existing Window Store actions and how Resume is opened.
5. Inspect `WindowWrapper`, `WindowControls`, and the existing window registration pattern.
6. Inspect `App.jsx` and the Windows index/barrel exports.
7. Inspect installed dependencies and versions, especially `clsx` and `lucide-react`.
8. Inspect existing CSS/Tailwind conventions for Finder/sidebar/content classes.
9. Inspect existing generic window creation behavior and expected arguments/key format.
10. Identify which file types are already represented in location metadata and which viewer windows exist.

Do not assume the code exactly matches the tutorial's file paths or naming. Adapt to established repository conventions while preserving the tutorial's behavior.

If `clsx` is not installed, add it only if needed for the tutorial's conditional class composition. Do not add duplicate dependencies. Do not upgrade unrelated packages.

## Finder window shell

Implement a Finder component in the existing Windows directory.

- Use the repository's component naming and file extension conventions.
- Include the existing window header container with `WindowControls target="finder"`.
- Include the search icon from `lucide-react`, matching the tutorial's header treatment.
- Wrap the Finder component using the existing `WindowWrapper` HOC with the `"finder"` key.
- Export the wrapped Finder window using the same pattern as Safari and Resume.
- Register/import it in the Windows index and `App.jsx` as required by the existing architecture.
- Preserve existing window dragging, close, minimize, maximize/restore, focus, resizing, and z-index behavior.
- Do not implement search functionality merely because a search icon is present. The transcript only renders the icon in this chapter.

## Sidebar: Favorites and Work

The sidebar contains two named lists.

### Favorites

- Build the list from `Object.values(locations)`.
- Do not hard-code each location entry in JSX.
- Use each location's `id` as the React key.
- Render the location icon from `item.icon` and accessible alt text from `item.name`.
- Render the location name.
- On click, call the Location Store's `setActiveLocation(item)`.
- Compare `item.id` with `activeLocation.id` to determine the selected item.
- Use `clsx` for the conditional active/inactive CSS class, following the tutorial's pattern and the repository's class naming conventions.

### Work

- Build the Work project list from `locations.work.children`.
- Use the same reusable rendering logic as Favorites.
- Do not duplicate the list-item JSX.

### Reusable renderList

Extract the repeated sidebar list into a reusable function, conceptually:

```jsx
const renderList = (name, items) => (
  <div>
    <h3>{name}</h3>
    <ul>
      {items.map((item) => (
        // shared list item JSX
      ))}
    </ul>
  </div>
);
```

The function should receive the list heading and the array to render. Use it for:

- `renderList("Favorites", Object.values(locations))`
- `renderList("Work", locations.work.children)`

Adapt the exact syntax and placement to the existing component style. Keep this as a local render helper unless the repository has an established reason to extract a separate component.

## Main content area

- Render the active location's children in the Finder content area.
- Use the active location from the Location Store.
- Map over `activeLocation.children`.
- Use each item's `id` as the React key.
- Apply the item's `position` value as its layout/position CSS class, matching the tutorial's data-driven layout.
- Render the item's icon and name.
- Clicking an item calls `openItem(item)`.
- Keep the main content list inside the Finder body beside the sidebar, not below the sidebar.

If the active location can be `null` in the actual store API, handle that safely without inventing a new navigation behavior. The Location Store chapter's intended default is `locations.work`.

## openItem dispatch behavior

Implement an `openItem(item)` function in Finder. Use the actual metadata field names in the existing `locations` data; the transcript refers to `fileType`, `kind`, `href`, `id`, and `position`.

Handle item types in the tutorial's intended order:

### 1. PDF

If `item.fileType === "pdf"`:

- Open the existing Resume window using the Window Store's `openWindow` action.
- Use the existing Resume window key, `"resume"`.
- Do not implement another PDF viewer.
- Do not open a duplicate browser tab for the PDF.

### 2. Folder

If `item.kind === "folder"`:

- Call the Location Store's `setActiveLocation(item)`.
- Finder should display that folder's children through the main content area.
- Do not open a separate OS window just to navigate into a folder.

### 3. Figma and URL links

If `item.fileType` is one of the tutorial's supported external-link types (`"fig"` or `"url"`) and `item.href` exists:

- Open `item.href` in a new browser tab/window using the browser's `window.open` behavior described in the tutorial.
- Use safe external-link handling. Prefer `window.open(item.href, "_blank", "noopener,noreferrer")` or an equivalent safe pattern supported by the app.
- Do not fabricate missing `href` values.
- If an external-link item has no `href`, do not attempt to open an invalid destination; handle it gracefully and report the missing metadata.

### 4. Other file types

For remaining file types:

- Call the existing Window Store `openWindow` action using the tutorial's dynamic key convention based on `item.fileType` and `item.id` (conceptually a template string such as `${item.fileType}-${item.id}`).
- Pass the item data as the window's associated data using the existing store API.
- Inspect the actual Window Store signature before implementing. Do not guess argument order or add a second window-management API.
- This generic window path prepares for future text/image viewers, but those viewer components are not part of this chapter.
- If a generic window can be opened but no corresponding viewer is registered yet, do not fabricate viewer content. Explain that the next chapter will implement the text/image viewers.

## Data integrity and user portfolio content

The `locations` constant is the source of Finder's sidebar and content. Do not create a second hard-coded project catalogue inside Finder.

- Reuse the existing `locations` object created for the Location Store.
- Preserve the actual top-level location names and verified metadata.
- Preserve the user's existing pet projects and URLs where those are already represented in the repository.
- Do not reintroduce tutorial sample projects (such as the instructor's Nike example) as if they were the user's work.
- Do not invent projects, descriptions, technologies, file URLs, Figma links, images, IDs, or file types.
- If the current location data does not yet contain enough child items to demonstrate all tutorial branches, report which metadata is missing. Do not fabricate production portfolio content merely to make every branch appear populated.
- Keep this chapter focused on consuming the location data. Make only the smallest necessary data changes when a verified schema mismatch prevents the Finder from working.

## Explicitly out of scope

Do not implement these in the Finder chapter:

- Text viewer UI/component.
- Image viewer UI/component.
- New PDF viewer; reuse the existing Resume window.
- Search input or search filtering; only the search icon is shown in this transcript segment.
- Breadcrumb navigation.
- Back/forward navigation history.
- Drag-and-drop file management.
- File upload, rename, delete, or move operations.
- New project catalogue or CMS.
- Backend/API/database integration.
- GPS, maps, or geolocation.
- Additional Finder view modes (list/grid/column) unless already present in the tutorial baseline/repository.
- New visual effects or animations not demonstrated in the chapter.

## Acceptance criteria

The milestone is complete only when all applicable checks pass.

### Window integration

- [ ] Finder component exists in the established Windows directory.
- [ ] Finder is exported through the Windows index/barrel.
- [ ] Finder is imported/registered in `App.jsx`.
- [ ] Finder is wrapped with `WindowWrapper` using the `"finder"` key.
- [ ] Finder header uses `WindowControls` with target `"finder"`.
- [ ] Search icon is present in the header; no unrequested search behavior has been added.
- [ ] Existing window lifecycle behavior remains functional.

### Sidebar

- [ ] Favorites are generated dynamically from `Object.values(locations)`.
- [ ] Work items are generated dynamically from `locations.work.children`.
- [ ] Both lists use the reusable `renderList(name, items)` helper.
- [ ] Each entry renders its data-driven icon and name.
- [ ] Clicking an entry changes `activeLocation` through the Location Store.
- [ ] Active and inactive styles are conditionally applied using `clsx`.
- [ ] The selected state follows `activeLocation.id`.

### Main content

- [ ] Main content renders `activeLocation.children`.
- [ ] Each item uses its `id` as key.
- [ ] Each item uses its `position` metadata for the CSS/layout class.
- [ ] Each item displays its icon and name.
- [ ] Clicking an item calls `openItem(item)`.

### Item opening

- [ ] PDF items open the existing Resume window.
- [ ] Folder items update the active location.
- [ ] `fig` and `url` items with a valid `href` open in a new tab/window safely.
- [ ] Other file types invoke the existing generic Window Store opening mechanism with the expected dynamic key and item data.
- [ ] No text or image viewer has been implemented prematurely.
- [ ] Missing optional metadata does not crash Finder or trigger invalid navigation.

### Regression and verification

- [ ] Location Store remains the source of active Finder location state.
- [ ] Window Store remains responsible for window lifecycle state.
- [ ] HOC, Safari, and Resume still work.
- [ ] Finder close/reopen preserves the active location during the same app session.
- [ ] Relevant build, lint, and type-check commands pass, or existing failures are clearly distinguished from regressions.
- [ ] Browser testing confirms sidebar selection, folder navigation, PDF opening, and external link behavior where valid data exists.
- [ ] The implementation has been compared with the supplied tutorial transcript and available visual reference.

Do not mark an acceptance criterion complete unless it has actually been verified.

## Implementation workflow

1. **Orient:** inspect Git status, Location Store, `locations` constants, Window Store, HOC, Resume, and application registration.
2. **Plan:** report the files to create/update and identify any missing location metadata or generic-window API requirements.
3. **Build shell:** create and register the Finder window with the existing HOC/window architecture.
4. **Build sidebar:** render Favorites and Work from the location data and extract `renderList`.
5. **Build content:** render active location children using `position`, icon, and name metadata.
6. **Build dispatch:** implement `openItem` for PDF, folder, external link, and generic file cases.
7. **Verify:** run build/lint/type-check and test the supported interactions.
8. **Explain:** summarize files changed, behavior implemented, and any unsupported item types due to missing metadata/viewers.
9. **Pause:** wait for the user's confirmation before starting the text/image viewer chapter.

Do not automatically proceed to the next chapter.

## Communication style

- The user communicates in English and Taglish. Respond naturally and explain technical decisions clearly.
- Explain how Finder consumes the Location Store and Window Store.
- Distinguish tutorial behavior from adaptations required by the existing repository.
- Do not claim to have reproduced exact source code when only the transcript was supplied.
- Keep the implementation aligned with the tutorial before proposing enhancements.

## Suggested Copilot prompt

> Use the `/finder` skill. Implement the Finder chapter from the JavaScript Mastery macOS portfolio tutorial using the transcript in the skill (02:22:09–02:37:28). First inspect Git status, the completed Location Store, locations constants, Window Store API, WindowWrapper, WindowControls, Resume window, Windows index, and App.jsx. Build and register the Finder window; add the Favorites and Work sidebar lists using a shared `renderList(name, items)` helper; use `clsx` for active location styling; render the active location's children using their position/icon/name metadata; and implement `openItem` for PDF (open existing Resume), folder (set active location), fig/url (safely open href in a new tab), and other file types (use the existing generic Window Store window API with a key derived from fileType and id and pass the item data). Reuse existing location data and do not invent projects or metadata. Do not implement text/image viewers, search behavior, breadcrumbs, or other enhancements; those belong to later work. Preserve HOC, Safari, Resume, and window behavior. Run relevant checks, report verified acceptance criteria, and wait for my confirmation before proceeding.
