---
layout: technical
title: Brightdesk templates
description: How the template gallery in each Brightdesk product is built, what Create does, and where Planner keeps saved templates.
permalink: /technical/templates.html
---

# Templates

Every Brightdesk product opens on a **Home** page with a gallery of templates. This page explains how it works. For the everyday steps, read [Start from a template](../everyday/templates.html).

## How the gallery is built

| Part | Where it lives | What it does |
| --- | --- | --- |
| Home and New pages | `src/frame/file-area.js` | The **Home** page shows **Start new**, the first templates and **More templates**. The **New** page shows the full gallery. |
| Gallery | `src/frame/template-gallery.js` | Draws the cards, the **Search for templates** box, the group buttons and the preview with **What is inside** and **Create**. Each product has its own copy, with small differences in layout. |
| Template list | One file per product (table below) | The name, group, short description, what is inside and how to build each template. |
| Pictures | `src/template-pictures/` | A light and a dark picture of each template, in WebP. They are taken from the product itself by `scripts/take-template-pictures.js`. |

The window opens on the **Home** page unless **Show the Home page when** … **starts** is turned off in **Options** (the product's name is in the middle).

## What Create does

**Create** builds new work on this device from the template list. The result is ordinary work you can change, save and export.

- The template itself never changes, so you can use it again.
- **Database** and **Lists** add a few example records or items when **With a few example records** or **With a few example items** is ticked.
- **Planner** dates start from the day you choose, which is today unless you change it.

## Internet and privacy

Templates and their pictures ship inside each product. The gallery and the template lists make no network requests, so templates work fully offline. Nothing you type in a template is sent anywhere. This follows the [offline-first rules](data-and-privacy.html).

## Templates you save in Planner

**Save as template** in Planner keeps a copy of the current plan's buckets, tasks, labels, fields and sprints. Comments, attachments and progress are not kept. Saved templates are stored by Planner on this device, with its other settings, and show under **New plan** as *Your template*. The bin button beside one deletes it after asking first. Plans already made from it stay.

The other nine products do not save your own work as a template yet, but all ten can import one.

## Templates you import

**Import a template…** on the **Home** and **New** pages takes a Word, Excel or PowerPoint template, depending on the product. The checks are in `src/template-import-safety.js`:

- The file must be what its name says, and must not unpack to an unsafe size or place.
- Macros, ActiveX controls and objects from other programs are removed. Links that would fetch something are dropped.
- The computer's own virus scanner is used where a program can call one: Microsoft Defender on Windows and ClamAV on Linux.
- A file that fails goes to a quarantine folder and is never opened.

Imported templates are kept in the product's own data folder, under `Templates/Imported`, apart from the built-in ones.

## Templates in each product

| Product | Templates | Groups | Template list |
| --- | --- | --- | --- |
| Pages | 34 | Resumes and letters, Reports and proposals, Business, School and study, Home and events | `src/pages-templates.js` |
| Sheets | 24 | Money, Business, Work, Home, School | `src/sheets-templates.js` |
| Decks | 22 | Business, Teaching, Simple, Personal | `src/decks-templates.js` |
| Notes | 24 | Work, School, Planning, Personal, Papers | `src/notes-ready-pages.js` |
| Database | 18 | People, Business, Work, Events, School, Home | `src/database-templates.js` |
| Forms | 17 | Business, Events, School, Work | `src/forms-templates.js` |
| Lists | 16 | Work, Business, People, Events, Home | `src/lists-templates.js` |
| Planner | 17 | Work, Events, Home, School | `src/planner-templates.js` |
| To Do | 15 | Home, Travel, Events, School, Work, Personal | `src/todo-templates.js` |
| Workspace | 15 | Work, Business, Personal | `src/workspace-templates.js` |

**Source:** the main branch of each product repository on 23 December 2026 (Pages a975f53, Sheets 2f98a8d, Decks c37784d, Notes 84ba3fa, Database 3105884, Forms 60b6cb9, Lists 80ad0c2, Planner 5fdeb0c, To Do 26237d2, Workspace bcd434a). The steps were run from source on Linux. Windows, macOS and installed copies were not tested.
