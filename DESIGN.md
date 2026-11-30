---
name: ToDo
description: A focused daily checklist built with Astryx Core.
colors:
  canvas: "light-dark(#f1f1f1, #1b1b1b)"
  surface: "light-dark(#ffffff, #262626)"
  accent: "light-dark(#1b1b1b, #f1f1f1)"
  on-accent: "light-dark(#ffffff, #111111)"
  text-primary: "light-dark(#000000, #ffffff)"
  text-secondary: "light-dark(#474747, #9e9e9e)"
  border: "light-dark(#00000014, #ffffff1a)"
  info: "light-dark(#0074e2, #6d9cfe)"
  success: "light-dark(#198100, #64af4c)"
  error: "light-dark(#c9303a, #ff705d)"
typography:
  body:
    fontFamily: "Figtree, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, Helvetica, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.43
  label:
    fontFamily: "Figtree, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, Helvetica, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.43
  title:
    fontFamily: "Figtree, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, Helvetica, Arial, sans-serif"
    fontSize: "20px"
    fontWeight: 600
    lineHeight: 1.4
rounded:
  control: "10px"
  dialog: "12px"
---

# Design System: ToDo

## Overview

**Creative North Star: "The Daily Checklist"**

ToDo uses Astryx Core's neutral theme and component grammar rather than a local imitation. Figtree, grayscale surfaces, and a centered checklist keep the interface direct and easy to scan; system appearance is the first-use default, with a persistent Astryx Switch for explicit light or dark mode.

The required account dialog preserves the existing sign-in flow. Once signed in, the task list remains the primary surface, with completion state and actions close to each task.

**Key Characteristics:**
- Astryx Core components and neutral theme tokens are the visual source of truth.
- One centered, uninterrupted daily task list.
- Figtree typography across navigation, content, and controls.
- System-default light/dark mode with a persistent Astryx Switch and semantic status colors.

## Colors

The neutral palette pairs soft grayscale surfaces with black or white accent controls; blue, green, and red communicate semantic status.

### Primary
- **Neutral Accent** (`light-dark(#1b1b1b, #f1f1f1)`): Primary controls use the theme's high-contrast accent in either color mode.

### Secondary
- **Information Blue** (`light-dark(#0074e2, #6d9cfe)`): Informational states and links, not decorative emphasis.

### Tertiary
- **Success Green** (`light-dark(#198100, #64af4c)`): Positive validation feedback.

### Neutral
- **Canvas** (`light-dark(#f1f1f1, #1b1b1b)`): The page background in light and dark modes.
- **Surface** (`light-dark(#ffffff, #262626)`): Dialog and input surfaces.
- **Primary Text** (`light-dark(#000000, #ffffff)`): Main headings and task content.
- **Secondary Text** (`light-dark(#474747, #9e9e9e)`): Supporting copy and completion summary.
- **Divider** (`light-dark(#00000014, #ffffff1a)`): Fine outlines and task-row separators.
- **Error Red** (`light-dark(#c9303a, #ff705d)`): Validation and error feedback.

### Named Rules

**The Neutral Accent Rule.** Keep primary controls monochrome; use saturated colors only for semantic status.

## Typography

**Display Font:** Figtree (with the Astryx theme's system fallbacks)

**Body Font:** Figtree (with the Astryx theme's system fallbacks)
**Label/Mono Font:** Figtree for labels; platform monospace only for code.

**Character:** Compact, clear, and consistent. The installed neutral theme supplies Figtree and scales its base size for coarse-pointer narrow screens.

### Hierarchy
- **Headline** (600, 35px at the inspected workspace width, 44px line height): The Today heading.
- **Title** (600, 20px, 28px line height): Dialog and section titles.
- **Body** (400, 14px, 20px line height): Tasks and supporting copy; the theme raises the base to 16px on coarse-pointer narrow screens.
- **Label** (500, 14px, 20px line height): Form labels and action text.

### Named Rules

**The One-Family Rule.** Use the Astryx theme's Figtree family throughout; do not introduce a second display face.

## Layout

The Astryx AppShell and TopNav frame a centered task workspace capped at 720px. The workspace keeps the Today heading, completion summary, composer, and flat task list in one column. At 600px and below, the workspace tightens its inline padding and task actions stay visible for touch.

The required account dialog overlays the workspace until authentication, preserving the existing account flow. The list itself remains uninterrupted rather than being split into task cards.

## Elevation & Depth

Task rows use dividers and tonal surfaces rather than shadows. Astryx Dialog supplies the elevated account surface and modal scrim; keep that elevation reserved for the required authentication flow.

### Shadow Vocabulary
- **Dialog** (`oklch(0 0 0 / 0.5) 0px 4px 6px 0px, oklch(0 0 0 / 0.7) 0px 12px 24px 0px, oklch(1 0 0 / 0.15) 0px 0px 0px 1px inset`): Astryx's account dialog above the task workspace.

### Named Rules

**The Flat List Rule.** Use row dividers for task structure; do not turn individual tasks into floating cards.

## Shapes

Astryx's controls use compact rounded corners (10px in the inspected button and text-input wrappers); the account dialog is slightly larger (12px). Task rows remain square-edged and rely on separators.

## Components

### Buttons
- **Shape:** Astryx Button defaults with 10px corners.
- **Primary:** Monochrome accent with its paired on-accent text color.
- **Hover / Focus:** Keep Astryx's built-in interactive and keyboard-focus states.
- **Secondary / Ghost:** Use for account-mode switching and low-emphasis actions.

### Chips
- **Style:** The completion summary is neutral text inside a thin Astryx border.
- **State:** Read-only count, not a filter or action.

### Cards / Containers
- **Corner Style:** Do not add task cards; the account Dialog uses 12px corners.
- **Background:** Astryx surfaces distinguish the dialog and controls from the page canvas.
- **Shadow Strategy:** Reserve elevation for the required account dialog.
- **Border:** Use theme dividers and emphasized field borders.

### Inputs / Fields
- **Style:** Astryx TextInput with a visible label and neutral surface.
- **Focus:** Preserve the component's built-in focus treatment.
- **Error / Disabled:** Use Astryx status messages and disabled states; do not replace them with custom color-only indicators.

### Navigation
- **Style:** Astryx AppShell and TopNav provide the compact brand bar and account actions.
- **States:** Keep the component's built-in focus and responsive behavior.

### Task Row
- **Structure:** A flat list row combines Astryx CheckboxInput, task text, and labeled IconButtons.
- **State:** Completion is explicit; edit and delete actions appear on hover or focus and remain visible at touch widths.
- **Reordering:** Preserve the existing drag-and-drop affordance.

## Do's and Don'ts

### Do:
- **Do** use installed Astryx Core components and neutral theme tokens as the source of truth.
- **Do** default to system light/dark mode, persist explicit user selections, and reserve semantic colors for status.
- **Do** keep the task list as the primary, uninterrupted surface.
- **Do** keep task actions labeled and keyboard-focusable.

### Don't:
- **Don't** recreate Astryx controls with native lookalikes or one-off styling.
- **Don't** introduce a saturated primary-action color.
- **Don't** wrap individual task rows in decorative cards.
- **Don't** hide task actions at touch widths.
