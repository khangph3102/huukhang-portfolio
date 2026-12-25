# Huu Khang - Portfolio 2026

Static HTML/CSS/JS portfolio built from your Artboard 1 Bento concept and synced with `https://huukhang.artstation.com/`.

## Features
- **Artboard 1 Cover Layout**: Hero banner (`PORTFOLIO 2026`), split profile sidebar (`3x3` white circular software badges for `3ds Max`, `ZBrush`, `Blender`, `Substance Painter`, `RizomUV`, `Marmoset Toolbag`, `Photoshop`, `After Effects`, plus 1 reserved slot), and 3 interactive Bento tiles (`3D Art`, `2D Illustration`, `Video`).
- **Single-Page Showcase + Lightbox**: Clicking any Bento tile smoothly scrolls to `#showcase` and filters by category. Clicking any project opens a multi-slide Lightbox supporting high-res images, breakdowns, slide notes, and native HTML5 `<video>` playback.
- **Zero-Dependency Local Preview**: Double-click `index.html` directly in your browser (works over `file://` without any build tool or server).
- **Synced ArtStation Imagery + Video Placeholders**: All 39 ArtStation project images (`11` 3D Art + `28` 2D Illustration) are stored locally in `assets/`. Drop `.mp4` clips into `assets/video/` and your portrait into `assets/profile/avatar.jpg` to auto-replace the remaining placeholders.

## Structure
- `index.html` - Page markup & Lightbox dialog
- `css/style.css` - Layout, responsive Bento, placeholder styling & Lightbox
- `js/projects.js` - All profile details, software items, and projects (edit here to add/update works)
- `js/main.js` - Filtering, Bento jump links, Lightbox slider, clipboard copy & asset detection
- `assets/` - Local image/video drop folders (see `assets/README.md`)
