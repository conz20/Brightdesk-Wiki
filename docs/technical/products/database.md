---
layout: technical
title: Brightdesk Database technical reference
description: Database field types, record operations, search, sorting and CSV export.
permalink: /technical/products/database.html
---

<img class="technical-product-icon" src="../../assets/images/product-icons/database.svg" alt="Brightdesk Database application icon" width="80" height="80" loading="lazy">

# Database technical reference

Database keeps tables of records. Everything you make stays on your computer.

## Kinds of field

Text, long text, number, currency, date, email, web address, checkbox, choice list, linked record, attachment and calculated. A field can be required.

## Parts of a database

| Part | What it does |
| --- | --- |
| Table | Holds the records |
| Query | Finds records by rules. Results are for reading. |
| Crosstab | Puts sums where rows and columns meet |
| SQL | `SELECT`, `INSERT`, `UPDATE` and `DELETE`. A change asks first, and **Undo** takes it back. |
| Form | Shows one record at a time |
| Report | Puts records on paper, in groups with totals |
| Macro | Does several steps one after the other |

## Linked tables

When a linked record is deleted, you choose what happens: do not allow it, empty the box, or delete the linked records too.

## Files

| What Brightdesk does | Kinds of file |
| --- | --- |
| Opens | `.csv`, `.tsv`, `.txt`, `.xlsx`, `.xlsm`, `.accdb` and `.mdb`, each as a new table |
| Saves a copy as | PDF and CSV |

To save a copy, choose **File**, then **Export**.

<figure><a class="step-picture" href="../../assets/images/guides/export-database.png"><img src="../../assets/images/guides/export-database.png" alt="The Export page in Database, with the kinds of file it can save" width="1200" height="780" loading="lazy"></a></figure>

## Limits

- A database must keep at least one table. Deleting a table deletes its records.
- From an Access file, only the tables are brought in. Forms, reports, links, pictures and files are not. The Access file is not changed.
- Attached files can be up to 25 MB each.

## Related information

- [Database full guide](../../products/database.html)
- [Database examples with pictures](../../examples/database.html)
- [File formats](../file-formats.html)
- [Data and privacy](../data-and-privacy.html)
