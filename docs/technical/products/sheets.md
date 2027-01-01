---
layout: technical
title: Brightdesk Sheets technical reference
description: Spreadsheet input, formula operators, calculation functions and export capabilities in Brightdesk Sheets.
permalink: /technical/products/sheets.html
---

<img class="technical-product-icon" src="../../assets/images/product-icons/sheets.svg" alt="Brightdesk Sheets application icon" width="80" height="80" loading="lazy">

# Sheets technical reference

Sheets is the spreadsheet editor. Everything you make stays on your computer.

## Formulas

A formula starts with `=`. There are almost 500 functions, including `SUM`, `AVERAGE`, `XLOOKUP`, `FILTER`, `SORT`, `UNIQUE`, `LET` and `LAMBDA`.

| Write | Meaning |
| --- | --- |
| `A1` | One cell |
| `A1:A5` | A group of cells |
| `$A$1` | A cell that stays the same when you copy the formula. Press **F4** to switch. |
| `=SUM(B2:B6)` | Adds the numbers from B2 to B6 |

A function that gives a list of answers fills the cells below by itself.

## Data

- Sort, filter, slicers and tables with a name.
- PivotTables on a new sheet.
- Remove duplicates, text to columns, Flash Fill and Goal Seek.
- Get data from a text, CSV, JSON or XML file, and repeat the same steps later with **Update**.
- Colour rules, drop-down lists, grouped rows and columns, and names for cells.

## Charts

Column, stacked column, bar, line, area, pie, doughnut, scatter, and columns with a line. Trend lines are included. Excel files keep the charts.

## Files

| What Brightdesk does | Kinds of file |
| --- | --- |
| Opens | `.xlsx`, `.xlsm`, `.xlsb`, `.ods`, `.csv`, `.tsv`, `.slk` and Brightdesk projects (`.bdesk`) |
| Saves a copy as | PDF, Excel (`.xlsx`) and Brightdesk projects |

To save a copy, choose **File**, then **Export**.

<figure><a class="step-picture" href="../../assets/images/guides/export-sheets.png"><img src="../../assets/images/guides/export-sheets.png" alt="The Export page in Sheets, with the kinds of file it can save" width="1200" height="780" loading="lazy"></a></figure>

## Limits

- **Record macro** on the **View** tab records steps to run again. They stay on this computer, work in every file and are not saved in files. Macros inside Excel files (VBA) never run.
- An Excel copy keeps the answers of a PivotTable, not a live one. It leaves out the small charts inside cells and the slicers.
- Charts and pictures in `.ods` and `.xlsb` files are left out, and a notice says so.
- Sheet protection stops changes by accident. It is not a password.

## Related information

- [Sheets full guide](../../products/sheets.html)
- [Sheets examples with pictures](../../examples/sheets.html)
- [File formats](../file-formats.html)
- [Data and privacy](../data-and-privacy.html)
