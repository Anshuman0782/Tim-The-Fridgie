# Tim The Fridgie website

A static site: plain HTML, CSS and JavaScript, no framework and no server code.

## Editing pages

The `.html` files in this folder are **generated**. Edit the sources in `src/`, then rebuild:

```
python tools/build.py
```

- `src/pages/*.html`: the main content of each page. A comment at the top sets the page's
  title, description, active menu item (`nav`), extra stylesheets (`css`) and scripts (`js`).
- `src/partials/`: parts shared by every page (icon sprite, header, footer) and the service-page
  sidebar, which is pasted in with `{{include:service-aside}}`.

## Folders

| Folder | What is in it |
| --- | --- |
| `assets/css/base` | colours, fonts, reset, headings |
| `assets/css/layout` | header, footer, service-page layout |
| `assets/css/components` | buttons, reveal animations, page heroes, content blocks, thermometer |
| `assets/css/sections` | homepage sections |
| `assets/css/pages` | styles used by one inner page |
| `assets/js/core` | shared helpers and the module loader |
| `assets/js/modules` | one file per behaviour (tabs, lightbox, FAQ, snow, mouse trail, ...) |
| `assets/images` | photos, logo, and small blurred copies used as hero backdrops |

## Contact form

The form checks the fields, then opens the visitor's email app with the message addressed to
timthefridgie@gmail.com. To have messages delivered directly, connect it to a form service or a
small backend (see the note at the top of `assets/js/modules/contact-form.js`).

## Preview locally

```
python -m http.server 5178
```

Then open http://localhost:5178.
