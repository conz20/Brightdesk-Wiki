# Brightdesk product icon set

This folder contains the current Brightdesk product icons, copied exactly from `assets/product-icons/` in Brightdesk-Assets on 20 December 2026, after they were redrawn as one family. Change them there first. Each icon is a separate, self-contained SVG with a 256 × 256 view box and an accessible title and description.

## Visual index

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| <img src="pages.svg" width="56" height="56" alt=""> **Pages** | <img src="sheets.svg" width="56" height="56" alt=""> **Sheets** | <img src="decks.svg" width="56" height="56" alt=""> **Decks** | <img src="notes.svg" width="56" height="56" alt=""> **Notes** | <img src="database.svg" width="56" height="56" alt=""> **Database** |
| <img src="forms.svg" width="56" height="56" alt=""> **Forms** | <img src="lists.svg" width="56" height="56" alt=""> **Lists** | <img src="planner.svg" width="56" height="56" alt=""> **Planner** | <img src="to-do.svg" width="56" height="56" alt=""> **To Do** | <img src="workspace.svg" width="56" height="56" alt=""> **Workspace** |

The visible product names provide each icon's label, so the preview images use empty alternative text to avoid repeating the same names to screen-reader users.

## Included icons

| File | Product |
| --- | --- |
| `pages.svg` | Pages |
| `sheets.svg` | Sheets |
| `decks.svg` | Decks |
| `notes.svg` | Notes |
| `database.svg` | Database |
| `forms.svg` | Forms |
| `lists.svg` | Lists |
| `planner.svg` | Planner |
| `to-do.svg` | To Do |
| `workspace.svg` | Workspace |

## Use and accessibility

- Use the icon as a supporting visual next to the product's visible text label.
- When the nearby text already names the product, use empty alternative text (`alt=""`) so assistive technology does not announce the same name twice.
- When the icon is used without a visible text label, provide meaningful alternative text such as `Brightdesk Pages`.
- Keep the SVG's `title` and `desc` elements when adapting an icon.
- Preserve the 256 × 256 view box, clear silhouette and readable contrast at small sizes.
- Do not recolour or combine icons in ways that confuse the product distinctions.

## Publication status

These are original source-library illustrations, not screenshots of the Brightdesk interface. Each icon also has a byte-for-byte copy in `docs/assets/images/product-icons/` for use by its matching customer guide. The public-output checker allows only these ten named SVGs and validates their structure, accessible title and description, static element and attribute allowlist, local use and alternative text. Keep the source copies canonical; regression tests detect any mismatch with the public copies.

No external images, font files, scripts, CSS imports or remote references are used.
