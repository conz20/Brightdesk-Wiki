---
layout: default
title: Brightdesk Database
description: Make tables, add records, and find, sort and print them in Brightdesk Database.
status: Needs review
checked: December 2026
permalink: /products/database.html
---

![Brightdesk Database product icon](../assets/images/product-icons/database.svg){: .product-guide-icon }

# Brightdesk Database

## Overview

Use Database to keep a lot of facts in order, find them quickly, and print them neatly.

Would you rather see it done? Open the [Database examples](../examples/database.html). There are 8, each with a picture of the finished result.

## Getting started

### Make a table

1. Open the **Create** tab and choose **Table**.
2. Type a name, such as **Plants**, and choose **Create**.

Your table is in the list on the left. A new database also starts with an empty one called **Table1**.

### Add fields

A field is one fact about each thing, such as its name or price.

1. Open the **Table Fields** tab and choose **New field**.
2. Type a name and choose what it holds, such as **Text**, **Number**, **Date** or **Choice list**.
3. Tick **Required field** if it must never be empty.
4. Choose **Add field**.

Each field is a column. To change its name, kind or order later, choose **Design view** on the **Home** tab.

### Add and change records

A record is one row, such as one plant or one person.

1. On the **Home** tab, choose **New record**.
2. Fill in the boxes and choose **Add record**.
3. To change something later, click it in the table and type.

Your changes are saved as you type.

## Workflows

<div class="workflow-diagram-scroll" role="region" tabindex="0" aria-label="Scrollable three-step workflow diagram">
  <img src="../assets/images/workflows/guide-database.svg" alt="Three-step workflow: create a table, choose fields, then add records." class="product-workflow-diagram">
</div>

*Illustrative workflow, not a screenshot of the Brightdesk interface.*

### Find and sort records

1. Type a word in **Search records** at the top.
2. To change the order, choose a field under **Sort by** on the **Home** tab.
3. Choose **Totals** to add things up at the bottom.

Clear the search box to see every record again.

### Ask a question with a query

1. Open the **Create** tab and choose **Query**.
2. Choose the fields you want, then **Add a rule** to say what to look for.
3. Choose **Run**.

Queries are for reading. Change records in the table or a form.

### Make a form or a report

1. Click your table in the list on the left.
2. Open the **Create** tab. Choose **Form** to fill in one record at a time, or **Report** for a page to print.

Both are kept in the list on the left and always show your latest records.

### Link two tables

1. Open the **Database Tools** tab and choose **New link**.
2. Choose the two tables that belong together, such as orders and customers.

Choose **Relationships** to see every table and link on a map.

### Bring in or save a copy

1. Open the **External Data** tab.
2. Choose **CSV, Excel or Access file** to bring in records as a new table.
3. Choose **CSV file** to save a copy of the table you have open.

Database shows you the first records before it brings anything in.

### Remove a field or a table

1. Open the **Table Fields** tab.
2. For a field, choose **All fields**, then **Remove** beside it.
3. For a whole table, choose **Delete table**.

Database asks you first. **Delete table** will remove that table and its records, and Database must keep at least one table.

## Troubleshooting and common questions

**Why can I not delete my last table?** Database must keep at least one table. Make another one first.

**What happens if I remove a field?** That field and what it held are removed from every record. Save a CSV copy first if you may need it.

**Can I open an Access file?** Yes. Its tables are brought in. Its forms, reports, links, pictures and files are not, and the Access file itself is not changed.

**Can a field work something out for me?** Yes. On the **Table Fields** tab, choose **Calculated field** and type a sum, such as `[Price]*[Amount]`.

## Current feature boundaries

Database keeps everything on this computer. It does not go online or let several people work at once. You can also write SQL and simple macros from the **Create** tab. Attached files can be up to 25 MB each.

## Guide status

**Needs review.** These steps were checked in Database running on Linux in December 2026. The check did not cover the link choices in “Link two tables” or the file windows in “Bring in or save a copy”. They still need to be checked in an installed copy on Windows, Mac and Linux.

## Need the technical detail?

For product behaviour, file handling and technical boundaries, see the [Brightdesk Database technical reference](../technical/products/database.html).

[Back to Brightdesk Help](../index.html)
