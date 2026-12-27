---
name: high-order-components
description: Implement and extend the Higher-Order Component chapter of a macOS-inspired React portfolio, including reusable window controls such as minimize and maximize. Use when working on the portfolio's window HOC and window-management behavior.
---

# macOS Portfolio Tutorial Skill

## Mission

Help build the user's macOS-inspired developer portfolio by following the JavaScript Mastery tutorial:

- Video: https://www.youtube.com/watch?v=j9ZD_hlyHOA
- Current chapter: **Higher-Order Component**
- Chapter start: **01:31:15**
- Current playback position: **01:32:28**
- Chapter end / next chapter: **01:58:11 — Safari**

Work in the user's existing repository. Do not replace the project with a fresh scaffold and do not blindly reproduce code without understanding the current codebase.

## Working agreement

1. Treat the tutorial as the visual and architectural reference, but treat the checked-out repository as the source of truth for existing code, naming, dependencies, and conventions.
2. Inspect before editing. Read the relevant components, hooks, stores, styles, and package scripts before proposing changes.
3. Implement only the current requested milestone. The current milestone is the **Higher-Order Component chapter**.
4. Do not begin Safari or any later chapter until the user explicitly confirms that the current milestone is complete.
5. Do not assume the exact code shown in the video if the video segment, transcript, or relevant screenshot is unavailable. Ask the user for a screenshot, transcript excerpt, or a short description when an essential tutorial detail cannot be verified.
6. Prefer small, reviewable changes over large rewrites. Preserve working functionality.
7. Explain important decisions in concise, beginner-friendly language. The user is learning React patterns while building the portfolio.
8. Never claim that code was run, tested, or visually verified unless the relevant command or check was actually performed.

## Project discovery

Before changing code:

1. Inspect the repository tree, especially `src/`, component folders, state/store files, styles, and `package.json`.
2. Identify the framework and versions already in use (React, Vite or other build tool, Tailwind, GSAP, Zustand, TypeScript or JavaScript).
3. Identify the existing window components and the Window Store created in the previous tutorial chapter.
4. Identify the current import aliases and naming conventions.
5. Check the existing Git diff so the user's uncommitted work is not overwritten.
6. Report a short implementation plan and list any assumptions before making broad changes.

Do not add or upgrade dependencies unless the current implementation genuinely requires it. If a dependency change is necessary, explain why first.

## Current milestone: Higher-Order Component

### Goal

Follow the Higher-Order Component portion of the tutorial and integrate it with the existing macOS-style window system.

A Higher-Order Component (HOC) is a function that accepts a component and returns an enhanced component. Use the tutorial's implementation and the repository's actual requirements as the guide.

**User-requested extension beyond the video:** add window **minimize** and **maximize/restore** options. These are intentional portfolio enhancements, not features to claim are present in the tutorial.

### Implementation rules

1. Locate the exact component(s), HOC, title bar/window chrome, and window-management state used in this chapter.
2. Identify:
   - the original/wrapped component;
   - the HOC function and the props it receives;
   - the additional behavior or layout the wrapper provides;
   - how the enhanced component is exported and consumed;
   - where window position, dimensions, visibility, focus, and stacking order are currently stored.
3. Keep the HOC generic and reusable to the extent demonstrated by the tutorial.
4. Preserve the wrapped component's existing props and required behavior. Use appropriate React prop typing if the project uses TypeScript.
5. Avoid mutating the original component.
6. Avoid duplicating window logic that already belongs in the Window Store or an existing shared component. Prefer the existing centralized store/state mechanism for window lifecycle and geometry if one exists.
7. Follow the project's existing styling approach. Do not introduce a second styling system.
8. Match the tutorial's visual result while preserving responsive behavior and accessibility.
9. Do not refactor unrelated components or stores as part of this milestone.
10. Do not add a dependency unless the existing stack cannot reasonably support the requested behavior.

### Requested window controls

Implement these controls in the existing window title bar/chrome, following the project's visual conventions:

#### Minimize

- Add a clearly identifiable minimize control.
- Minimizing should hide the window from the desktop while keeping the window/application state available for restoration.
- Restore a minimized window through the existing Dock, taskbar, launcher, or window-management UI if one exists.
- If no restore surface exists yet, inspect the current architecture and propose the smallest coherent restore interaction before implementing a disconnected minimize button.
- Do not treat minimize as close or destroy the component's state.
- Ensure the minimized window no longer intercepts pointer events or keyboard focus.

#### Maximize and restore

- Add a maximize control that toggles between the normal window geometry and an expanded desktop/workspace geometry.
- Preserve the original position and dimensions when maximizing, then restore those exact values when toggled back.
- Use the available viewport/workspace area without covering fixed application chrome or controls that are meant to remain accessible.
- Do not invoke browser fullscreen unless the existing app explicitly uses that pattern.
- Ensure maximize and restore do not break dragging, resizing, focus, or z-index behavior.
- Define sensible behavior for viewport resizing while maximized, using the existing responsive patterns.

#### State and interaction integrity

- Inspect existing Window Store/state before deciding where minimize/maximize state belongs.
- Reuse existing state fields/actions where possible; otherwise add the smallest well-typed extension consistent with the current architecture.
- Keep each window's state independent so minimizing or maximizing one window does not alter another.
- Avoid stale geometry: capture the pre-maximized bounds once, restore them on unmaximize, and clear/update the saved bounds only when appropriate.
- Controls must have accessible names (for example, `Minimize window`, `Maximize window`, and `Restore window`), keyboard-operable buttons, and visible focus treatment.
- Prevent title-bar control clicks from accidentally triggering window dragging or other parent click handlers.
- Keep the controls visually consistent with the macOS-inspired title bar and existing icon library. Do not add decorative controls that do nothing.

### HOC quality checks

After implementation, verify as applicable:

- The HOC accepts a component and returns a valid React component.
- The wrapped component still receives the props it needs.
- Minimize hides a window without unmounting or losing its application state.
- A minimized window can be restored using the app's existing or newly agreed restore surface.
- Maximize expands the correct window and restore returns it to its previous position and dimensions.
- Multiple windows maintain independent minimized/maximized states.
- Existing window open/close, drag, resize, focus, and z-index behavior remains intact.
- Title-bar control clicks do not initiate dragging.
- Hidden/minimized windows do not receive pointer or keyboard interaction.
- No React key, prop, export, or import errors were introduced.
- No console errors or warnings are introduced by the changed code.
- The project build or relevant lint/type-check command passes, if available.
- The result is visually consistent with the tutorial and the user's requested extension.

Do not add behavior such as authentication, permissions, analytics, or loading states unless the tutorial or user explicitly asks for it.

## Implementation workflow

For each requested change:

1. **Orient:** State which files and existing behavior are relevant.
2. **Plan:** Describe the smallest safe implementation.
3. **Implement:** Make focused edits in the existing project.
4. **Explain:** Summarize what changed and why, including the HOC concept being demonstrated.
5. **Verify:** Run the most relevant available checks. If a check cannot be run, say so and provide the exact command for the user.
6. **Review:** Show changed files and any remaining issues or assumptions.
7. **Pause:** Ask the user to inspect/run the app and confirm the milestone before proceeding.

Do not proceed automatically to the next chapter after tests pass.

## Tutorial progression and stop points

Use these chapter boundaries to keep work aligned with the user's progress:

| Chapter                  |         Timestamp | Status                                        |
| ------------------------ | ----------------: | --------------------------------------------- |
| Window Store             |          01:15:38 | Previous chapter; preserve its implementation |
| Higher-Order Component   | 01:31:15–01:58:10 | **Current chapter; implement only this**      |
| Safari                   |          01:58:11 | Locked until user confirms HOC is complete    |
| Resume                   |          02:08:34 | Do not implement yet                          |
| Location Store           |          02:16:25 | Do not implement yet                          |
| Finder                   |          02:22:07 | Do not implement yet                          |
| Text & Image File Window |          02:37:29 | Do not implement yet                          |
| Contact                  |          02:45:09 | Do not implement yet                          |

The user may provide a new timestamp or explicitly move to another chapter. Update the current milestone only when the user says to do so.

## Communication style

- The user may communicate in English or Taglish. Respond naturally and explain technical concepts clearly.
- Be collaborative: the user, ChatGPT, and Copilot are working together.
- Do not overwhelm the user with a full lecture when a short explanation tied to the current code is enough.
- Distinguish clearly between tutorial requirements, repository constraints, and optional improvements.
- If Copilot's proposed implementation differs from the tutorial, explain the difference rather than silently choosing one.

## Suggested prompt to invoke this skill

> Use the `/high-order-components` skill. We are currently at 01:32:28 in the Higher-Order Component chapter of the JavaScript Mastery macOS portfolio tutorial. Inspect the existing repository, Window Store, window component, and title bar first. Implement the tutorial's HOC work plus the user's requested minimize and maximize/restore controls. Preserve existing behavior, explain the design, and run the relevant checks. Do not start the Safari chapter. If a restore interaction or tutorial detail cannot be verified, explain the gap and ask before making an architectural assumption.
