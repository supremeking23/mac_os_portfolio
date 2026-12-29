---
name: home
description: Implements the Home desktop project folders and the Gallery/Photos challenge for the macOS-style portfolio, following the JavaScript Mastery tutorial. Use when the user invokes /home or asks to continue the Home and Gallery chapter. Implements Home first and waits for approval before the Gallery phase.
---

## Goal

Implement the Home desktop shortcuts from the JavaScript Mastery macOS portfolio tutorial (02:52:58–03:01:56), then implement the optional Gallery/Photos challenge as a separate phase.

**Follow the tutorial's baseline.** Do not add unrelated polish, new interactions, extra animations, or redesigns. Preserve the existing portfolio architecture and all completed chapters.

## Mandatory workflow

1. Inspect the repository before editing:
   - Check `git status` and existing diffs. Never overwrite or discard uncommitted user work.
   - Find the app entry point, component exports, constants/locations data, Finder implementation, Location Store, Window Store, existing window registration patterns, and existing Image Viewer.
   - Inspect the actual project objects under `locations.work.children`, especially their IDs, names, `windowPosition`, and folder/location structure.
   - Check the installed GSAP version and how plugins are imported and registered elsewhere in the project.
   - Inspect the existing image/photo data conventions and the Image Viewer window key/configuration.

- Inspect whether the project already has a media/video component or video playback dependency. Prefer native browser video playback over adding a new dependency.

2. Match the current codebase. Do not assume paths, store method signatures, window keys, or data shapes from the transcript.
3. Implement only the current phase. Run relevant checks and report what was verified.
4. Stop after Phase 1 and ask for confirmation before starting Phase 2.

---

# Phase 1 — Home desktop project folders

## Tutorial requirements

### 1. Create and register the Home component

- Create `Home.jsx` (or match the repository's existing filename and casing convention) under the existing components structure.
- Export it through the appropriate components `index.js`.
- Import and render it from the app entry point, following the existing component composition order. The tutorial places Home at the bottom of the app composition.
- This is a desktop component, **not a window**. Do not wrap it in `WindowWrapper`.

### 2. Render project shortcuts from Finder locations

- Use the existing `locations` data from the project's constants.
- Derive the desktop projects from `locations.work?.children ?? []` so the app can render an empty list safely if Work or its children are unavailable.
- Map over the project locations and render one list item per project.
- Use each project's stable `id` as the React key.
- Use the existing folder image asset (`/images/folder.png` in the tutorial); first inspect the repository's actual public asset path and use the correct existing asset. Do not create a duplicate asset unnecessarily.
- Set the image `alt` text to the project's name.
- Render the project name in a paragraph below/alongside the folder icon, matching the tutorial's existing styling conventions.

### 3. Position and style the desktop folders

- Use the project's existing `clsx` dependency/pattern if it is already part of the project.
- Each list item should have the `group` and `folder` classes, plus the relevant `project.windowPosition` classes/data as the tutorial intends.
- Inspect the actual `windowPosition` values and the project's CSS/Tailwind setup before deciding how they are applied. Do not convert or rewrite the stored positions without a reason.
- Preserve the tutorial's intentionally scattered desktop placement. Do not invent new positions for projects that do not have them.
- Keep the folder class available for the draggable behavior.

### 4. Make folders draggable with GSAP

- Use the installed GSAP Draggable plugin, following the repository's actual dependency version and plugin-registration conventions.
- The tutorial uses a `useGSAP` hook with a callback that creates draggable behavior for the `.folder` elements, with an empty dependency array.
- Inspect whether `useGSAP` and Draggable are already registered/imported in this project. Reuse the existing setup; do not register the same plugin repeatedly or introduce another animation library.
- Scope the draggable setup to the Home component/container where supported by the existing `useGSAP` pattern.
- Ensure the behavior applies to all rendered `.folder` elements, including the initial project list.
- Clean up/revert GSAP-created behavior according to the existing `useGSAP` conventions when the component unmounts.
- Do not add persistence of dragged positions; that is not part of this tutorial chapter.

### 5. Open the selected project in Finder

- Read the existing Window Store and Location Store APIs before implementing the click handler.
- On folder click:
  1. Set the active location to the clicked project object using the existing Location Store action.
  2. Open the existing Finder window using the exact window key/configuration already used by Finder elsewhere in the app.
- Set the active location **before** opening Finder so Finder renders the selected project's contents.
- Attach the click handler to the folder list item (or the existing clickable folder surface), not to an unrelated child.
- Avoid accidentally triggering a browser navigation or selecting text while dragging, if the existing folder styles/interaction conventions already handle this.
- Do not create a second Finder implementation or a new window type for desktop folders.

## Phase 1 acceptance criteria

- [ ] Home is rendered as a desktop component, not a window.
- [ ] Desktop shortcuts are derived from `locations.work?.children ?? []`; no project list is duplicated or hardcoded in Home.
- [ ] Each project has the correct folder asset, accessible alt text, and displayed name.
- [ ] Each folder uses its existing `windowPosition` styling/data.
- [ ] All desktop folders can be dragged using the project's existing GSAP setup.
- [ ] Clicking a folder sets that project as the active location and opens the existing Finder window.
- [ ] Finder shows the clicked project's contents.
- [ ] Empty/missing Work data does not crash the Home component.
- [ ] Existing Finder, windows, dock, navigation, resume, contact, and file viewers still work.
- [ ] Relevant lint/build/type checks pass, or any pre-existing failures are clearly identified.

## Phase 1 completion report

Report:

- Files created/changed.
- How the actual Location Store and Window Store APIs were used.
- How GSAP Draggable was imported/registered and scoped.
- Acceptance criteria results.
- Commands/checks run and their actual results.
- Any assumptions or blockers.

**Stop here. Do not implement the Gallery challenge until the user confirms Phase 1 is complete.**

---

# Phase 2 — Gallery / Photos challenge

This phase is the tutorial's optional hands-on challenge (approximately 03:00:15–03:01:36), expanded according to the user's Gallery requirements. Implement it only after Phase 1 is reviewed and approved.

## What this Gallery is

Treat this as a **personal media showcase inside the macOS-style portfolio**, not a blog or a full vlog site. It can eventually showcase:

- Travel photos and videos.
- Food photography.
- T-shirt/product photography for an Etsy shop.
- Canva designs, posters, illustrations, and other creative work.
- Technology, developer-life, and project visuals.

For now, seed it with temporary royalty-free stock media. The user will replace these with their own photos, videos, and designs later. Clearly mark demo media as placeholders; never imply that stock photos depict the user or their actual experiences.

## Required Gallery file/folder experience

The Gallery should behave like a simple Finder-style media directory, not a flat wall of unrelated thumbnails.

Use a clear folder hierarchy under the Gallery root. Related media belongs together in an album folder. Every album folder must contain a human-readable `.txt` description explaining what the album is about. The folder may contain a mix of images, videos, and its `.txt` description file.

Suggested logical structure (adapt actual asset paths and the repository's conventions):

```text
Gallery/
├── about-me/
│   ├── about-me.txt
│   ├── profile-01.jpg
│   ├── workspace-01.jpg
│   └── coffee-01.jpg
├── travel/
│   └── resort-escape/
│       ├── resort-escape.txt
│       ├── resort-01.jpg
│       ├── resort-02.jpg
│       ├── resort-walkthrough.mp4
│       └── beach-ambience.mp4
├── fandom/
│   └── avengers-doomsday/
│       ├── avengers-doomsday.txt
│       ├── cosmic-city.jpg
│       ├── dramatic-sky.jpg
│       └── sci-fi-teaser-mood.mp4
└── designs/
    └── (future user-created design albums)
```

This is a conceptual content structure; use the existing `locations`/Finder data model if it can represent nested folders and files cleanly. Do not create a second unrelated filesystem model if the current Finder/location data model is designed to support it.

### Root-level media versus albums

- The Gallery root may contain a small number of standalone stock images that serve as a temporary **“About Me” / personal-life visual placeholder**, as the user requested.
- These are generic lifestyle/editorial stock images selected to suggest a developer's everyday life (for example, a person working at a laptop, a café/workspace scene, or a travel portrait).
- Do not label these as actual user photos or use captions that assert the pictured person is the user. The `.txt` description should explicitly say these are temporary stock placeholders, not real personal photos.
- If several images/videos share a subject, trip, product, event, or theme, put them in one album folder instead of scattering them at the root.
- Keep the root uncluttered. Do not place every media file directly under `Gallery/`.

## Initial sample albums and content

Create these three initial sample collections using properly licensed stock media:

### A. Root / About Me placeholder

Purpose: a small set of generic stock images that gives the root Gallery a personal, approachable feel while the user has no personal media ready.

- Use a few coherent lifestyle/editorial stock photos: a person at a laptop, a tasteful desk/workspace, and perhaps a café or city-life scene.
- Select images with a consistent visual style and suitable composition for thumbnails.
- Do not select images that look like a specific identifiable public figure or imply that the subject is the user.
- Include a root-level `about-me.txt` (or an equivalent text file supported by the Finder data model) stating that the images are temporary stock placeholders and will be replaced with the user's own photos later.

### B. `travel/resort-escape/` album

Purpose: a sample resort getaway/travel album, not a claim that the user has visited a particular real resort.

Include a mix of:

- Resort exterior or pool/beach view.
- Tropical beach / sea / landscape.
- Resort room or relaxing lounge detail.
- A short resort walkthrough or scenic resort clip.
- A short ocean/pool ambience clip if a suitable licensed clip is available.
- `resort-escape.txt` describing the sample album as a placeholder travel/resort collection. Do not invent a real trip date, resort name, or personal travel story.

### C. `fandom/avengers-doomsday/` album

Purpose: a fan-themed moodboard/placeholder collection associated with the user's interest in _Avengers: Doomsday_.

Copyright and accuracy requirements:

- The album title and its `.txt` description may refer to _Avengers: Doomsday_ as the subject of a fan collection.
- Use only generic, properly licensed stock visuals that evoke a cinematic superhero / science-fiction mood: dramatic city skyline, cosmic sky, abstract energy, dramatic clouds, futuristic architecture, or similar.
- Do **not** use movie stills, trailers, leaked footage, official posters, copyrighted character artwork, Marvel/Avengers logos, actor likenesses, or media ripped from social platforms.
- Do not make generic stock assets look like official film promotional material. Add a clear note in `avengers-doomsday.txt` that this is an unofficial fan-made moodboard using generic stock media, not official artwork or footage and not affiliated with Marvel or the film's rights holders.
- Do not invent plot details, release information, cast claims, or other film facts in the description.

## Media licensing and sourcing

- Use royalty-free stock media from reputable providers such as Unsplash, Pexels, or Pixabay only after checking the specific asset's current license/usage terms.
- Do not assume every item on a provider site has identical licensing. Avoid assets with unclear rights, restrictive editorial-only terms, or visible watermarks.
- Record each asset's provider, original asset page URL, creator/author when available, and license/terms reference in the media data or a dedicated credits file.
- Prefer downloading properly licensed, optimized assets into the repository's public media directories for the initial implementation, so the demo does not rely on fragile hotlinks.
- Keep video clips short and compressed for web use. Avoid committing huge original video files. If a suitable clip is too large, use a stable provider-hosted URL and document that choice.
- Do not use copyrighted film footage, music videos, commercial product photos, or social-media reposts as stock placeholders.

## Long-term storage architecture

The initial implementation must use local project assets in the repository. However, **design the Gallery so media storage can be changed later without rewriting the Gallery UI**.

- Keep media metadata separate from component markup, in a dedicated data/constants module or the existing project data model.
- Each media item should have a stable `id`, `type` (`image`, `video`, or `text`), `title`/display name, `src` or content reference, category/folder relationship, and appropriate accessibility metadata.
- For images, include meaningful `alt` text.
- For videos, include a thumbnail/poster and accessible title/label.
- For text files, include a local content reference or text content in the data model, depending on the existing file-viewer architecture.
- Keep provider attribution/license metadata alongside the relevant item or in a credits file.
- Use local paths for now (for example, `/images/gallery/...` and `/videos/gallery/...`, adjusted to actual repository conventions).
- Do not hardwire storage-provider logic into the Gallery component. A later migration to Cloudinary, Cloudflare R2, or another object-storage/CDN provider should require changing media records/configuration, not the gallery layout or viewer components.
- Do not implement Cloudinary, R2, S3, uploads, authentication, or a backend in this chapter. This is a future migration goal only.

## Before coding

- Inspect the existing Windows directory and `index.js` exports.
- Inspect the App entry point and how other windows are registered.
- Inspect the Window Store's `openWindow` signature and the exact data shape expected by the existing Image Viewer and Text Viewer.
- Inspect the existing `locations`/Finder data model, including how nested folders, image files, video files, and `.txt` files are represented and opened.
- Inspect the Finder's existing file-opening dispatch logic. Reuse it wherever possible so the Gallery's folders and files behave consistently with Finder.
- Inspect the existing image/photo data conventions, Image Viewer key/configuration, and Text Viewer key/configuration. Do not guess window keys.
- Inspect whether the project already has a video component or playback dependency. Prefer native browser video playback over adding a new dependency.
- Determine whether the tutorial's `photos.jsx` maps to a `Photos` component in this repository. Follow current naming/casing conventions rather than blindly copying a filename.
- If the current Finder model cannot open video or text files, make the smallest consistent extension needed and explain it before/after implementation. Do not break existing file dispatch behavior.
- Do not invent personal photos, real trip details, or product designs. The only invented content allowed is clearly identified generic demo/stock placeholder media and album descriptions.

## Implementation requirements

### 1. Create and register the Photos/Gallery window

- Create the Photos/Gallery window component in the existing Windows directory.
- Export it through the Windows `index.js`.
- Import/register it in the App entry point, following the same pattern as the other windows.
- Use the existing `WindowWrapper` and `WindowControls` conventions.
- Use the exact window key consistently across registration, wrapper, and `openWindow` calls. Confirm the key from the repository rather than guessing.

### 2. Render a folder-oriented Gallery

- Follow the tutorial's structure: a window header and content area.
- Present the Gallery root as a browsable collection of folders and any intentionally loose root-level placeholder files.
- Related media must be grouped into album folders. A folder should open to show its contents.
- Each album folder must include a `.txt` description file explaining the album's theme and purpose.
- A folder's contents can mix images, videos, and `.txt` files.
- Reuse the current Finder/location model and existing Text Viewer/Image Viewer behavior when feasible. Avoid building a separate, inconsistent folder navigation system.
- Use stable IDs as React keys.
- Keep all folder/media metadata separate from component markup.
- Show meaningful file names, image alt text, and accessible video labels. Clearly distinguish video items (for example, with a play indicator).
- If the existing architecture uses `locations` as the source of folder contents, represent Gallery albums in that same structure rather than creating parallel hardcoded arrays.

### 3. Open media and descriptions

- For images, call the existing Window Store `openWindow` action using the exact image viewer key and payload shape already used by Finder. Clicking an image should open it in the existing Image Viewer, not a new browser tab, unless the app's established behavior explicitly requires otherwise.
- For videos, play the selected clip using a simple accessible native `<video controls>` playback surface, preferably within the Gallery window or an existing generic media window pattern. Do not send videos to the Image Viewer.
- For `.txt` descriptions, open the existing Text Viewer using its exact key and data shape. Do not build another text viewer.
- Ensure folder clicks navigate into the selected album using the established location state/navigation pattern.
- Keep the Finder's existing behavior for PDFs, folders, images, links, and other file types intact.

### 4. Initial media content

- Add the root About Me stock placeholders and the two sample albums described above: `travel/resort-escape/` and `fandom/avengers-doomsday/`.
- Use actual licensed stock assets with source and license records; do not create fake URLs or pretend a source was verified.
- If media sourcing/download cannot be completed by Copilot in the local environment, it must report the missing assets and provide a precise list of required asset types and target paths. It must not silently substitute broken links, random images, or unverified external URLs.
- Keep the initial collection modest and optimized. Prioritize coherent, high-quality thumbnails and a small number of short videos over volume.

## Phase 2 acceptance criteria

- [ ] Gallery is a personal media showcase, not a blog/vlog platform.
- [ ] Gallery root is folder-oriented and not cluttered with unrelated media.
- [ ] Related media are grouped in album folders.
- [ ] Every album folder includes a `.txt` description file.
- [ ] Album folders can contain a mix of photos, videos, and `.txt` files.
- [ ] Root has a small About Me placeholder set using generic stock images, with a text note that they do not depict the user.
- [ ] `travel/resort-escape/` contains a coherent resort/travel stock collection and a description file, without invented personal trip claims.
- [ ] `fandom/avengers-doomsday/` contains only generic licensed cinematic/sci-fi stock media and an explicit unofficial fan-moodboard disclaimer; no copyrighted film/character assets.
- [ ] Media entries are data-driven and have stable IDs.
- [ ] Media attribution and license/source details are recorded.
- [ ] Clicking a folder navigates into that album.
- [ ] Clicking an image opens the correct item in the existing Image Viewer.
- [ ] Clicking a video plays the correct clip through a simple video playback experience.
- [ ] Clicking a `.txt` file opens the existing Text Viewer.
- [ ] Local assets are used for now, while the data model remains cloud-storage-provider agnostic.
- [ ] No Cloudinary/R2/S3 integration or upload backend is introduced in this chapter.
- [ ] Existing Finder, Image Viewer, Text Viewer, and other app features remain intact.
- [ ] Relevant lint/build/type checks pass, or pre-existing failures are clearly reported.

## Phase 2 completion report

Report:

- Files and directories created/changed.
- The actual Gallery/Photos window key, Image Viewer key, and Text Viewer key used.
- How Gallery albums integrate with the existing Finder/location data model.
- The media item schema and how it supports local assets now and cloud URLs later.
- Each stock asset's provider/source/license record.
- How video playback is implemented.
- Acceptance criteria results.
- Commands/checks run and their actual results.
- Any missing assets, assumptions, or blockers.

## Out of scope

Unless the user explicitly requests them, do not:

- Add desktop context menus, selection boxes, snapping, or persistent drag positions.
- Add new animations or visual effects beyond the tutorial's Draggable behavior.
- Redesign the desktop or folder appearance.
- Add a new photo viewer or duplicate the existing Image Viewer.
- Add stock photos, fabricated personal content, or unrelated portfolio projects.
- Commit, push, deploy, or publish changes.
- Proceed to another chapter after these phases without the user's confirmation.
