---
name: resume
description: Implement the Resume application/window from the JavaScript Mastery macOS portfolio tutorial, including an embedded PDF viewer and a PDF download action. Use when building or modifying the portfolio Resume window.
---

# Resume — Tutorial Baseline Skill

## Mission

Implement the **Resume** chapter of the JavaScript Mastery macOS-style portfolio tutorial in the user's existing repository.

- Tutorial: https://www.youtube.com/watch?v=j9ZD_hlyHOA
- Resume chapter starts at: **02:08:34** (`t=7714s`)
- Resume chapter checkpoint shown in the supplied screenshot: **02:14:38**
- Next chapter: **Location Store**, approximately **02:16:25**

The goal is to reproduce the tutorial's Resume behavior and UI first. Do not add portfolio-specific enhancements in this milestone.

## Evidence and expected result

The user supplied a screenshot from the Resume chapter. It shows:

1. A top navigation item labelled **Resume**.
2. Clicking Resume opens a macOS-style application window.
3. The window header displays the existing window controls and the title **Resume.pdf**.
4. The window displays a PDF document inside the application.
5. A download icon in the window header downloads the same PDF.
6. The tutorial code shown in the screenshot imports `Document`, `Page`, and `pdfjs` from `react-pdf`.
7. The screenshot shows imports for the React-PDF annotation and text layer stylesheets.
8. The screenshot configures `pdfjs.GlobalWorkerOptions.workerSrc` using the `pdfjs-dist` worker module and `import.meta.url`.
9. The screenshot uses a download anchor with:
   - `href="files/resume.pdf"`
   - the `download` attribute
   - `title="Download resume"`
10. The Resume component is wrapped using the existing `WindowWrapper` HOC with the target key `"resume"` (follow the repository's actual existing naming and conventions).

The screenshot is the source for the visible behavior above. Where details such as exact PDF page sizing, loading states, or page navigation are not visible, inspect the existing repository and follow the tutorial code if available. Do not invent additional features.

## Strict scope: tutorial implementation only

Implement only the Resume chapter baseline:

- A Resume item in the existing top navigation, wired to the existing desktop/window opening mechanism.
- A Resume window using the existing window component architecture.
- The title `Resume.pdf`.
- An embedded PDF viewer using `react-pdf` (`Document` and `Page`) as shown in the tutorial.
- PDF.js worker configuration compatible with the project's bundler and installed package versions.
- Required React-PDF annotation/text layer stylesheets.
- A download control in the window header that downloads `files/resume.pdf`.
- Wrapping the Resume component with the existing `WindowWrapper` HOC and the `"resume"` target, consistent with the tutorial/repository.

Do not add:

- A redesigned resume page or custom HTML resume.
- Search, filtering, bookmarks, or browser-style PDF controls.
- A resume builder or CMS.
- A new backend/API for resume data.
- PDF generation or editing.
- Extra animations beyond those already supplied by the existing app.
- Additional sections, tabs, or profile widgets.
- Other portfolio enhancements not demonstrated by the tutorial.

## Project discovery before editing

Before changing files:

1. Inspect the repository tree and current Git diff/status. Do not overwrite uncommitted work.
2. Inspect the existing top navigation and how it opens desktop applications/windows.
3. Inspect the existing `WindowWrapper`, `WindowControls`, and window store/state.
4. Preserve the existing HOC/window behavior, including minimize, maximize/restore, dragging, resizing, focus, and z-index.
5. Inspect `package.json` and the installed versions of `react-pdf` and `pdfjs-dist`, if present.
6. Check whether `public/files/resume.pdf`, `files/resume.pdf`, or another existing resume PDF asset is already present. Follow the project's public/static asset convention.
7. Inspect the project's import aliases, CSS conventions, and component naming conventions.
8. Do not assume the screenshot's example resume belongs to the user. Use the user's own resume PDF if it already exists in the repository. If no PDF exists, do not create a fake resume; ask the user to provide the PDF or confirm the intended file path.

Present a concise plan before broad changes.

## PDF viewer implementation

- Use `react-pdf`'s `Document` and `Page` components as shown in the tutorial.
- Configure the PDF.js worker using the package/version and bundler conventions actually installed in the project. The screenshot demonstrates a `new URL(..., import.meta.url).toString()` approach; adapt only as needed for the current package version/build tool.
- Import the annotation and text layer CSS required by the installed `react-pdf` version.
- Point the `Document` to the actual project resume PDF asset.
- Render the PDF page(s) according to the tutorial's implementation. Inspect the tutorial/source code if available; do not assume page count or add a custom pagination UI unless shown.
- Keep the PDF viewer inside the existing Resume window.
- Ensure the document is sized to fit the window as closely as the tutorial demonstrates and does not break the existing window layout.
- Provide a basic loading/error fallback only if required to avoid a broken or blank application; keep it minimal and consistent with the project's existing patterns.
- Do not suppress PDF.js or React errors to make the UI appear successful.

## Download behavior

- Add the download anchor/control in the Resume window header, matching the screenshot's placement and icon style.
- The download must target the same PDF displayed in the viewer.
- Use the existing asset path convention. The screenshot shows `files/resume.pdf`; confirm the actual location and ensure the final URL resolves correctly in the built application.
- Preserve the `download` attribute and accessible title/label such as `Download resume`.
- Prevent the download control interaction from triggering window dragging, using the project's existing `stopWindowDrag` or equivalent pattern if needed.
- Do not add an unrelated external download URL.

## Navigation and window integration

- Clicking the existing top navigation's Resume item should open/focus the Resume window using the app's existing window store/action pattern.
- Use the target key `"resume"` where consistent with the tutorial and existing code.
- Reuse the existing `WindowWrapper` HOC and `WindowControls`; do not recreate window chrome.
- Ensure closing, minimizing, maximizing/restoring, dragging, resizing, focus, and z-index behavior continue to work as before.
- Keep dragging limited to the window header. Header controls must not start window dragging.
- Verify all three window-header controls independently:
  - Close hides the window and resets its state.
  - Minimize hides the window and makes the minimized window restorable.
  - Maximize toggles the existing maximized state; restore toggles it back.
- Do not change the behavior of Safari or other desktop applications.

## Window state indicator

- For Dock-backed apps, mirror macOS by showing a small running indicator dot beneath an app icon when its window is open.
- When the window is minimized, add a clear restore cue and preserve the running indicator.
- Clicking a minimized Dock icon must restore/focus the existing window rather than reopening or closing it.
- Use the existing accessible tooltip/label for minimized state, such as “App — minimized; click to restore”.
- Do not invent a separate window-management system or replace the existing window store.

## Acceptance criteria

The milestone is complete only when all applicable checks pass:

### Navigation and window

- [ ] A Resume item is visible in the existing top navigation.
- [ ] Clicking Resume opens or focuses the Resume window.
- [ ] The window title reads `Resume.pdf`.
- [ ] The window uses the existing `WindowWrapper` and `WindowControls`.
- [ ] Existing window interactions still work: close, minimize/restore, maximize/restore, drag, resize, focus, and z-index.

### PDF viewer

- [ ] The Resume window renders the supplied/approved PDF using `react-pdf`'s `Document` and `Page`.
- [ ] The PDF.js worker is configured correctly for the actual installed dependency versions and project bundler.
- [ ] Required annotation/text layer styles are loaded.
- [ ] The PDF is visible and readable within the Resume window.
- [ ] No blank viewer, worker-loading failure, missing-file error, or new console error remains.

### Download

- [ ] The header download icon/control is visible.
- [ ] It downloads the same PDF shown in the viewer.
- [ ] The download URL resolves correctly in the production build.
- [ ] The control has an accessible title/label and does not initiate window dragging.

### Scope and regression

- [ ] No extra Resume enhancements have been added beyond the tutorial baseline.
- [ ] No fake or sample resume has been substituted for the user's actual PDF.
- [ ] Safari and other existing windows still work.
- [ ] Relevant build/lint/type-check commands pass, or any pre-existing failures are clearly separated from regressions.
- [ ] The implementation has been visually checked against the supplied tutorial screenshot.

Do not mark a criterion complete unless it has actually been verified.

## Implementation workflow

1. **Orient:** inspect navigation, HOC, window store, package versions, and PDF asset availability.
2. **Plan:** identify the smallest set of files to modify and report whether a real resume PDF is available.
3. **Implement:** build only the tutorial's Resume window and PDF viewer.
4. **Explain:** summarize the changed files and how navigation, PDF rendering, and download work.
5. **Verify:** run the relevant build/lint/type-check commands and test the PDF viewer/download in the browser.
6. **Compare:** check the result against the supplied tutorial screenshot.
7. **Pause:** ask the user to confirm the Resume chapter is complete before moving to Location Store.

Do not automatically start the Location Store chapter.

## Communication style

- The user communicates in English and Taglish. Respond naturally and explain technical details clearly.
- Distinguish tutorial requirements from implementation details that must be adapted to the existing repository.
- Do not invent resume content or claim the sample resume in the tutorial is the user's.
- If the PDF file is missing, stop and ask the user to provide it or confirm its location rather than generating placeholder content.

## Suggested Copilot prompt

> Use the `/resume` skill. Implement the Resume chapter from the JavaScript Mastery macOS portfolio tutorial, using the supplied screenshot as the visual reference. First inspect the existing repository, top navigation, WindowWrapper, WindowControls, window store, installed react-pdf/pdfjs-dist versions, and available resume PDF assets. Reproduce the tutorial baseline only: clicking Resume in the top navigation opens a Resume.pdf window, the PDF is rendered with react-pdf Document/Page and the required PDF.js worker/layer styles, and the header download icon downloads that same PDF. Reuse the existing window architecture and preserve all existing window controls and behavior. Do not add enhancements or fabricate a resume PDF. If no actual resume PDF is present, stop and ask me for it. Run relevant checks, compare against the screenshot, and wait for my confirmation before proceeding to Location Store.
