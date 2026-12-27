---
name: safari
description: Implement the Safari browser window chapter of a macOS-inspired React portfolio, including a live project search and a data-driven pet-project showcase with dynamic categories and images. Use when building or extending the Safari app/window.
---

# Safari Portfolio Skill

## Mission

Continue the user's macOS-inspired developer portfolio by following the JavaScript Mastery tutorial:

- Tutorial: https://www.youtube.com/watch?v=j9ZD_hlyHOA
- Current chapter: **Safari**
- Chapter start checkpoint: **01:58:11**
- Previous chapter: Higher-Order Component (HOC), including the user's requested minimize and maximize/restore enhancements.

Work in the existing repository. Do not scaffold a new project or replace existing architecture.

## Product intent

The Safari window should act as an in-portfolio browser experience and, initially, a **showcase for the user's deployed pet projects**.

Prioritize real, working projects over placeholder content. The user wants to show deployed frontend work first. Backend projects are still being developed and can be added later when the user is ready.

Blogs and technical articles are optional future content. Do not build a blog section in this milestone unless the user asks.

## Initial projects to include

Add these two projects as the initial Safari showcase entries. Preserve the exact URLs:

1. **Pokémon Lite — National Pokédex**
   - URL: https://supremeking23.github.io/pokemon-lite-js/
   - Type: Pet project / frontend
   - The live page identifies itself as "National Pokedex".
   - Do not invent its framework, API, feature list, or implementation details. Inspect the repository if source is available; otherwise use only details confirmed by the live page or ask the user.

2. **Solar System View V2**
   - URL: https://supremeking23.github.io/solar-system-view-v2/
   - Type: Pet project / frontend
   - The live page title is "Solar System View" and includes educational content about the solar system, planets, the Sun, asteroids, comets, meteors, and moons.
   - The live page credits "Designed and Developed By: Ivan Christian Jay Funcion".
   - Do not invent its framework, API, feature list, or implementation details. Inspect the repository if source is available; otherwise use only details confirmed by the live page or ask the user.

## Explicit privacy and portfolio scope

- Do **not** add a link to the user's public GitHub profile.
- Do not add a GitHub profile button, GitHub account link, or profile URL in the Safari start page, project cards, footer, or contact area unless the user explicitly changes this instruction.
- It is acceptable to link directly to the two deployed project URLs above.
- Do not infer that the deployed projects are hosted by a particular person just from the hosting domain.
- Do not add backend projects, employer/client projects, confidential work, or work-in-progress projects without the user's explicit approval.
- The initial scope is the two frontend pet projects listed above.

## Project discovery before editing

Before making changes:

1. Inspect the existing repository structure and current branch/worktree state.
2. Inspect `package.json` and identify the existing React, routing, styling, animation, and icon conventions.
3. Inspect the existing Safari component, if already created, and identify the tutorial's expected component structure.
4. Inspect the HOC and window state/store implementation from the previous chapter. Preserve minimize, maximize/restore, focus, drag, resize, and z-index behavior.
5. Identify how app windows are opened and how the Safari window is mounted.
6. Inspect available local project files for project source, README files, and package metadata before describing project technologies or features.
7. Do not overwrite unrelated user changes or uncommitted work.
8. Present a concise implementation plan before broad changes.

Do not add dependencies unless necessary. Reuse the project's existing design system, styling, and icon library.

## Safari chapter implementation

Follow the tutorial's Safari chapter for the browser window's structure, controls, and visual behavior. The tutorial and current repository are the sources of truth for the chapter implementation.

The Safari window should feel like a browser inside the macOS-style desktop. Depending on the tutorial's structure, implement the relevant browser elements such as:

- window title bar and controls, reusing the existing HOC/window system;
- browser toolbar and navigation controls;
- address/search bar;
- start page or home page;
- project showcase entries for the two initial projects.

Do not invent extra browser features that are outside the tutorial or user's request.

### Project showcase behavior

Present the two projects as clear, clickable entries. Each entry should include:

- project name;
- concise description grounded in verified information;
- category labels rendered dynamically from the project's `categories` array;
- project image rendered dynamically from the project's `image` field, with a neutral fallback if absent;
- a clear action to visit/open the deployed project.

The visible project list must be filtered live by the search input described below. Project data must come from the separate data module, not a constant declared inside the Safari component.

If the tutorial's Safari implementation supports browsing a URL inside its content area, determine whether the external project can be embedded safely. Do not assume it can.

- If the site permits embedding, an iframe may be used if it fits the existing architecture and is accessible.
- If embedding is blocked by browser security headers, cross-origin restrictions, or other limitations, do not attempt to bypass them. Provide a clear external-open action instead.
- Avoid opening external sites automatically when the Safari window first mounts.
- Do not make the user's portfolio unusable if an external project is unavailable.

If the existing Safari component uses a browser-like address bar, make the project entries navigate through the app's intended browser interaction where feasible. Preserve the ability to open the original deployed URL in a new browser tab as a fallback.

### Search and live filtering

Add a search input to the Safari project showcase UI.

- As the user types, update the visible project list immediately (client-side filtering; no submit button or Enter key required).
- Match the query against the project's name, description, and category labels.
- Matching should be case-insensitive and should tolerate leading/trailing whitespace.
- An empty or whitespace-only query should show all projects.
- Show a concise empty-state message when no projects match.
- Keep the search input controlled by React state and use the project's existing input/styling conventions.
- Do not add a search dependency or backend/API call for this small local dataset.
- Give the input an accessible label (for example, `Search projects`).

### Data-driven project catalogue

Keep project content separate from the Safari component. Do **not** declare the project array inside the `Safari` component.

- Create a small dedicated data module in the existing project structure, such as `src/data/projects.ts` or `src/data/projects.js`, choosing the extension and location that match the repository's conventions.
- Export the project collection from that module and import it into the Safari component.
- Keep project-specific content in each object, including:
  - `name`
  - `description`
  - `url`
  - `categories` (an array of labels, e.g. `["Pet Project", "Frontend"]`)
  - `image` (a local asset import/path or a verified image URL; allow `null` when no project image is available)
- Render category labels by mapping over the `categories` array. Do not hard-code labels such as `Pet Project` and `Frontend` in the JSX.
- Render the project image using the object's `image` field. Do not hard-code one image or icon for every project.
- If `image` is `null` or unavailable, show a consistent neutral fallback (such as the existing project icon) without breaking the card layout.
- Prefer real screenshots or assets supplied by the user or present in the repository. Do not use unrelated stock imagery or invent project screenshots.
- Keep this data structure simple; do not introduce a CMS, database, API, or elaborate content-management abstraction.

Example shape only; adapt names, types, asset handling, and file location to the actual project:

```ts
export const projects = [
  {
    name: "Pokémon Lite — National Pokédex",
    description: "A web-based National Pokédex.",
    url: "https://supremeking23.github.io/pokemon-lite-js/",
    categories: ["Pet Project", "Frontend"],
    image: null,
  },
  {
    name: "Solar System View V2",
    description:
      "An educational solar-system site featuring the planets and the Sun.",
    url: "https://supremeking23.github.io/solar-system-view-v2/",
    categories: ["Pet Project", "Frontend"],
    image: null,
  },
];
```

Do not leave the array embedded in the Safari component after implementing this separation.

### Project descriptions and technologies

- Never fabricate a project's tech stack, APIs, database, features, metrics, or development history.
- Use source code, README files, or package metadata in the repository as evidence when available.
- If only the live website is available, keep the description conservative and based on visible content.
- Do not label a project as React, Angular, Vue, TypeScript, etc. unless verified.
- Do not invent screenshots or use unrelated stock images as project previews. Prefer actual project screenshots when they can be captured from the user's running project or supplied by the user. Otherwise use a simple, consistent project card treatment.

## Visual and interaction requirements

- Follow the tutorial's Safari styling and the portfolio's existing macOS visual language.
- Keep layout responsive.
- Ensure project links and browser controls are keyboard accessible and have clear accessible names.
- Provide visible focus styles.
- Use semantic buttons and anchors as appropriate.
- Avoid nested interactive elements.
- Ensure clicks on toolbar controls do not trigger window dragging.
- Preserve the previous chapter's minimize and maximize/restore behavior.
- Do not break other desktop apps/windows.
- Do not introduce decorative browser controls that do nothing. If a control is shown, implement its behavior or omit it.

## Out of scope for this milestone

Do not implement these unless the user asks:

- a blog or CMS;
- technical articles or learning notes;
- public GitHub profile or GitHub activity feed;
- backend project showcase;
- employer/client projects;
- project admin dashboard or content management system;
- authentication, analytics, or database integrations.

The user plans to add backend projects later, after they are ready to showcase.

## Verification checklist

After implementation, verify as applicable:

- Safari opens through the existing desktop/window system.
- The Safari window can be minimized and restored.
- The Safari window can be maximized and restored to its previous geometry.
- Existing drag, resize, focus, and z-index behavior remains intact.
- Both project entries are loaded from the separate project data module with the exact URLs.
- Project category labels are rendered from each object's `categories` array; there are no hard-coded category labels in the card JSX.
- Project images are rendered from each object's `image` field, and the fallback works when the field is `null` or unavailable.
- Typing into the search input immediately filters projects by name, description, and category, without requiring submission.
- Search matching is case-insensitive; clearing the query restores all projects; unmatched queries show an empty state.
- Each project action works and opens the correct destination.
- If iframe embedding is attempted, verify it actually loads; otherwise use the external-open fallback.
- No public GitHub profile link has been added.
- No blog, backend, employer, or client project has been added without approval.
- Project descriptions and technologies are supported by inspected evidence.
- The app builds and relevant lint/type-check commands pass, where available.
- No console errors or warnings are introduced by the changed code.

Do not claim tests or visual checks passed unless they were actually run.

## Workflow and stop point

1. Orient: inspect the existing repository and Safari-related code.
2. Plan: list the files and behavior to change.
3. Implement: make focused changes for this Safari milestone only.
4. Explain: summarize the component structure, project showcase behavior, and any limitations.
5. Verify: run relevant project checks and report actual results.
6. Pause: ask the user to inspect the running portfolio and confirm before moving to the next tutorial chapter.

Do not automatically continue to Resume or any later chapter after Safari is complete.

## Communication style

- The user communicates in English and Taglish. Respond naturally and explain concepts clearly.
- Distinguish tutorial functionality from user-requested portfolio customizations.
- Explain relevant React/browser concepts in context without overwhelming the user.
- If the tutorial's exact Safari behavior cannot be verified, ask the user for a screenshot or transcript excerpt rather than guessing.

## Suggested Copilot prompt

> Use the `/safari` skill. We are implementing the Safari chapter at 01:58:11 in the JavaScript Mastery macOS portfolio tutorial. Inspect the existing repository, Safari component, HOC, and window state/store first. Keep the project list in a separate data module, render category labels and images from each project object, and add a search input that filters the list immediately as I type. Include the two approved pet projects and exact URLs from the skill. Do not add my public GitHub profile, blogs, backend projects, employer/client work, or other projects. Do not invent project technologies, features, or images. Preserve minimize/maximize/restore and existing window interactions. Implement only this chapter, explain the changes, run relevant checks, and wait for my confirmation before proceeding.
