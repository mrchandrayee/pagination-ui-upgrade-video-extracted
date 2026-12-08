# Pagination UI Upgrade — Video Recreation

A responsive, runnable vanilla HTML/CSS/JavaScript project recreating the 10.1-second uploaded video titled **PAGINATION UI UPGRADE — HTML | CSS**.

## What is recreated from the video

### Basic Pagination
- White pill-shaped pager with previous/next arrows.
- Numbered pages 1–5.
- Circular outlined active page.
- Compact spacing and soft shadow.

### Premium Pagination
- Previous/next circular arrow controls.
- Dynamic numbered page buttons with ellipsis.
- Gradient active-page button and soft purple shadow.
- Page-size dropdown (10, 20, 50, 100 per page).
- “Go to” numeric page input and “Page” label.

The code panel in the video visibly includes HTML class names such as `premium-pagination`, `arrow`, `page active`, `page`, `dots`, `select-box`, and `goto-input`, plus CSS concepts for flex layout, spacing, white background, circular controls and gradient active state. These are reflected in the implementation.

## Additional working behaviour
- Both pagers respond to clicks.
- Previous and next controls disable at the ends.
- Premium page list recalculates and renders ellipses.
- Page-size selection recalculates page count.
- Go-to-page form validates and navigates.
- A sample records table updates with the selected page and page size.
- Keyboard focus states, responsive layout and reduced-motion support.

## Run locally

Open `index.html` directly, or run:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Fidelity note

The video shows a static Basic and Premium pagination preview plus small HTML/CSS source panels. The visible source fragments have been transcribed where legible and used as the basis for a complete implementation. The video does not show a backend or full original JavaScript; interactive page navigation and sample data are implemented as a working reconstruction, not claimed as byte-for-byte extraction of the original source.
