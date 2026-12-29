---
name: file-viewer
description: Implement macOS-style text and image file viewer windows for Finder items in the mac_os_portfolio React project.
---

# File Viewer — Tutorial Baseline Skill

## Mission

Implement the text and image viewer windows that are opened from Finder items in this macOS-style React portfolio.

The repository already has:

- a Finder item dispatcher for `txt` and `img` file types;
- Window Store entries for `txtfile` and `imgfile`;
- window keys declared in `WindowKey`;
- text and image metadata in `locations`;
- the shared `WindowWrapper` and `WindowControls` components.

The implementation should complete these two viewer windows only. Do not recreate Finder or change unrelated window behavior.

## Required behavior

### Text file viewer

- Create a `TextViewer` or `TxtFile` component in the established Windows directory.
- Wrap it with `WindowWrapper` using the `"txtfile"` window key.
- Render `WindowControls target="txtfile"`.
- Read the selected item from the Window Store's `txtfile.data`.
- Render the item name as the window title.
- Render `item.subtitle` and `item.description` when present.
- Keep missing metadata safe and do not crash.
- Keep project text content data-driven; do not duplicate text from Finder location constants.

### Image file viewer

- Create an `ImageViewer` or `ImgFile` component in the established Windows directory.
- Wrap it with `WindowWrapper` using the `"imgfile"` window key.
- Render `WindowControls target="imgfile"`.
- Read the selected item from the Window Store's `imgfile.data`.
- Render the item name as the window title.
- Render `item.imageUrl` or another verified image field.
- Add a useful fallback if image metadata is missing.
- Opening a text or image item creates a separate per-file window keyed by
  file type and item identity. Do not overwrite a currently open viewer.
- Use dynamic viewer window keys derived from `txtfile-` or `imgfile-` plus the
  Finder item's stable name/identity.
- Register dynamic viewer instances in `App.tsx` from the Window Store and
  preserve shared close, minimize, maximize, drag, focus, and resize behavior.
- Preserve the established text and image window dimensions and background styles.
- Keep text viewer content padding inside `.txtfile-content`.
- Allow both viewer windows to be resized by dragging their edges or lower-right
  corner, while preserving the shared title-bar drag behavior.
- Keep viewer minimum and maximum dimensions constrained to the desktop viewport.

### Registration

- Export both wrapped components through the Windows index.
- Import/register them in `App.tsx` so the components can receive the window state.
- Preserve each window's existing close, minimize, maximize, drag, focus, and z-index behavior.

### Finder integration

Verify that Finder dispatches:

- `txt` items to the `"txtfile"` window;
- `img` items to the `"imgfile"` window;
- the selected item data to `openWindow`.

Adapt only if the actual Finder implementation differs from that contract.

## Existing conventions

- Use repository path aliases such as `#components`, `#hoc`, `#constants`, and `#store`.
- Reuse `WindowWrapper` instead of duplicating window lifecycle logic.
- Reuse `WindowControls` instead of creating separate close/minimize/maximize controls.
- Read window data through `useWindowsStore`.
- Define file-specific data types without unsafe casts where practical.
- Match existing naming and CSS conventions.
- Use current data fields. Do not invent portfolio descriptions, project URLs, or images.

## Project discovery

Before editing:

1. Inspect Git status and preserve unrelated user changes.
2. Inspect Finder's `openItem` dispatch and existing window data shape.
3. Inspect `WindowStore` and `WINDOW_CONFIG`.
4. Inspect `WindowWrapper` and `WindowControls`.
5. Inspect existing text/image item metadata in `locations`.
6. Inspect existing Windows and CSS conventions.
7. Identify whether viewer components already exist before creating duplicates.

## Acceptance criteria

- [ ] A text viewer component exists and is registered for `"txtfile"`.
- [ ] An image viewer component exists and is registered for `"imgfile"`.
- [ ] Both viewers use `WindowWrapper` and `WindowControls`.
- [ ] Text items display their selected name and available text metadata.
- [ ] Image items display their selected `imageUrl`.
- [ ] Missing window data or image metadata is handled safely.
- [ ] Text and image viewers retain their established window dimensions and backgrounds.
- [ ] Text and image viewers can be resized from their edges/corner within viewport bounds.
- [ ] Finder can open text and image items with the existing dispatch.
- [ ] Opening another text or image item creates a separate viewer window.
- [ ] Closing a dynamic viewer removes only that per-file window.
- [ ] Existing window lifecycle behavior remains functional.
- [ ] Build and lint pass or failures are clearly distinguished from regressions.

## Suggested prompt

> Use the `/file-viewer` skill. Implement the text and image Finder viewer windows in this existing React repository. Inspect the actual Window Store data shape and Finder dispatch first. Create/register `txtfile` and `imgfile` components using the existing `WindowWrapper` and `WindowControls`; render the data-driven text description and image URL fields from the selected Finder item; handle missing data safely; and preserve all existing window lifecycle behavior.
