# Changelog

All notable changes to **Padles** are documented in this file.

## [2.0.2] - 2026-12-06

### Added
- **Board Layout Formats (Phase 1 & Phase 2)**:
  - **Wall**: Left-to-right shortest-column flex masonry layout with responsive column count on resize.
  - **Grid**: Uniform responsive row/column card matrix.
  - **Stream**: Centered single-column feed layout (`max-width: 640px`).
  - **Rows**: Vertically stacked horizontal section lanes with left-to-right scrollable card tracks.
  - **Timeline**: Horizontal chronological axis track with section milestones, node dots, and cards.
  - **Table**: Sortable spreadsheet view across Subject, Body, Attachment, Section, Author, Reactions, and board custom fields.
  - **Freeform**: Open 2D canvas with pointer-draggable cards, directional SVG Bezier connectors (`Connect posts`), and `Auto-arrange`, persisted inside post JSONB metadata.
  - **Map**: Interactive Leaflet.js + OpenStreetMap board map with clickable post markers, OSM Nominatim location search, and an `Unpinned` drawer for click-to-pin placement.
- **Science & STEM Board Icons**: Added a dedicated `Science & STEM` category (`36` science, astronomy, biology, lab, and engineering icons) and `🔬` quick-jump button in the icon picker.
- **Custom Board Icon Sources & R2 Pipeline**: Wired **Upload an image**, **Link**, **Search web** (Wikimedia Commons), **Take photo** (AV Studio), and **Draw** (Whiteboard) custom icon actions with automatic `<= 256x256` PNG canvas resizing, a 5 MB client cap, and direct Cloudflare R2 uploads.
- **Upload Size Guards**: Added 10 MB client-side size limits for post image uploads and custom wallpaper uploads (complementing the 100 MB R2 worker cap).

### Changed
- **Local Draft Auto-Save**: Moved draft storage from `sessionStorage` to `localStorage` and wired live `input` auto-saving for post subject and body drafts so written drafts survive refreshes and tab restarts.
- **Landing Page Cleanup**: Unified landing page `document.title` (`Padles — Visual Collaboration for Creative Work & Education`) to eliminate the title bar flicker, and removed the unfinished `Solutions` footer column.

### Fixed
- Eliminated the initial board-to-landing flash on load/reload by hiding the board shell elements by default until routing resolves and removing the premature `renderBoard()` call before `initRouter()`.
- Fixed custom image board icons displaying raw URL text after page reload via a unified `applyBoardIcon()` helper.
- Excluded internal `_freeform` and `_map` metadata keys from custom field chips inside post cards and the detail modal.

## [2.0.1] - 2026-11-29

### Added
- Online-only Supabase + Cloudflare R2 architecture, media viewer, auth roles, and clean Padlet-style board URLs.
- Custom R2 wallpapers with Fill/Tile/Blur display modes, smooth horizontal board scrolling (edge arrows, smart wheel, drag-to-pan), and WYSIWYG rich-text post composer.
