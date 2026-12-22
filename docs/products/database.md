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

Each task below has a picture. An orange ring shows you where to look. Click a picture to see it bigger.

For whole jobs from start to finish, open the [Database examples](../examples/database.html). There are 12.

## Getting started

### Make a table

1. Open the **Create** tab and choose **Table**.
2. Type a name, such as **Plants**, and choose **Create**.

<figure><a class="step-picture" href="../assets/images/guides/database-1.png"><img src="../assets/images/guides/database-1.png" alt="The new table box in Database with a name typed in" width="1200" height="780" loading="lazy"></a></figure>

Your table is in the list on the left. A new database also starts with an empty one called **Table1**.

### Add fields

A field is one fact about each thing, such as its name or price.

1. Open the **Table Fields** tab and choose **New field**.
2. Type a name and choose what it holds, such as **Text**, **Number**, **Date** or **Choice list**.
3. Tick **Required field** if it must never be empty.
4. Choose **Add field**.

<figure><a class="step-picture" href="../assets/images/guides/database-2.png"><img src="../assets/images/guides/database-2.png" alt="The New field boxes in Database with a name typed in" width="1200" height="780" loading="lazy"></a></figure>

Each field is a column. To change its name, kind or order later, choose **Design view** on the **Home** tab.

### Add and change records

A record is one row, such as one plant or one person.

1. On the **Home** tab, choose **New record**.
2. Fill in the boxes and choose **Add record**.
3. To change something later, click it in the table and type.

<figure><a class="step-picture" href="../assets/images/guides/database-3.png"><img src="../assets/images/guides/database-3.png" alt="Two records in a table in Database" width="1200" height="780" loading="lazy"></a></figure>

Your changes are saved as you type.

### Start from a template

A template is a ready-made database you can change. Database has 18.

1. Open Database. It opens on its **Home** page. Later, click **File**, then **New**.
2. Under **Templates**, click a picture, or click **More templates** to see them all.
3. Read **What is inside**. Use the arrows to look at the next one.
4. Click **Create**.

<figure><a class="step-picture" href="../assets/images/guides/database-templates.png"><img src="../assets/images/guides/database-templates.png" alt="The Contacts template in Database, with the Create button ringed in orange" width="1200" height="780" loading="lazy"></a></figure>

Your new database opens. Change any word or colour to make it yours. Templates come with Database, so they work without the internet.

Leave **With a few example records** ticked to see how it works, or untick it to start empty.

## Workflows

<div class="workflow-diagram-scroll" role="region" tabindex="0" aria-label="Scrollable three-step workflow diagram">
  <img src="../assets/images/workflows/guide-database.svg" alt="Three-step workflow: create a table, choose fields, then add records." class="product-workflow-diagram">
</div>

*Illustrative workflow, not a screenshot of the Brightdesk interface.*

### Find and sort records

1. Type a word in **Search records** at the top.
2. To change the order, choose a field under **Sort by** on the **Home** tab.
3. Choose **Totals** to add things up at the bottom.

<figure><a class="step-picture" href="../assets/images/guides/database-4.png"><img src="../assets/images/guides/database-4.png" alt="A search in Database that finds one of two records" width="1200" height="780" loading="lazy"></a></figure>

Clear the search box to see every record again.

### Ask a question with a query

1. Open the **Create** tab and choose **Query**.
2. Choose the fields you want, then **Add a rule** to say what to look for.
3. Choose **Run**.

<figure><a class="step-picture" href="../assets/images/guides/database-5.png"><img src="../assets/images/guides/database-5.png" alt="A new query in Database, ready for its fields and rules" width="1200" height="780" loading="lazy"></a></figure>

Queries are for reading. Change records in the table or a form.

### Make a form or a report

1. Click your table in the list on the left.
2. Open the **Create** tab. Choose **Form** to fill in one record at a time, or **Report** for a page to print.

<figure><a class="step-picture" href="../assets/images/guides/database-6.png"><img src="../assets/images/guides/database-6.png" alt="The Create tab in Database, with Form and Report" width="1200" height="780" loading="lazy"></a></figure>

Both are kept in the list on the left and always show your latest records.

### Link two tables

1. Open the **Database Tools** tab and choose **New link**.
2. Choose the two tables that belong together, such as orders and customers.

<figure><a class="step-picture" href="../assets/images/guides/database-7.png"><img src="../assets/images/guides/database-7.png" alt="The Database Tools tab in Database, with New link" width="1200" height="780" loading="lazy"></a></figure>

Choose **Relationships** to see every table and link on a map.

### Bring in or save a copy

1. Open the **External Data** tab.
2. Choose **CSV, Excel or Access file** to bring in records as a new table.
3. Choose **CSV file** to save a copy of the table you have open.

<figure><a class="step-picture" href="../assets/images/guides/database-8.png"><img src="../assets/images/guides/database-8.png" alt="The External Data tab in Database" width="1200" height="780" loading="lazy"></a></figure>

Database shows you the first records before it brings anything in.

### Remove a field or a table

1. Open the **Table Fields** tab.
2. For a field, choose **All fields**, then **Remove** beside it.
3. For a whole table, choose **Delete table**.

<figure><a class="step-picture" href="../assets/images/guides/database-9.png"><img src="../assets/images/guides/database-9.png" alt="The Table Fields tab in Database, with All fields and Delete table" width="1200" height="780" loading="lazy"></a></figure>

Database asks you first. **Delete table** will remove that table and its records, and Database must keep at least one table.

## Troubleshooting and common questions

**Why can I not delete my last table?** Database must keep at least one table. Make another one first.

**What happens if I remove a field?** That field and what it held are removed from every record. Save a CSV copy first if you may need it.

**Can I open an Access file?** Yes. Its tables are brought in. Its forms, reports, links, pictures and files are not, and the Access file itself is not changed.

**Can a field work something out for me?** Yes. On the **Table Fields** tab, choose **Calculated field** and type a sum, such as `[Price]*[Amount]`.

## Current feature boundaries

Database keeps everything on this computer. It does not go online or let several people work at once. You can also write SQL and simple macros from the **Create** tab. Attached files can be up to 25 MB each.

### Print a copy

1. Choose **File**, then **Print**.
2. Look at the picture of your pages on the right. Use the arrows under it to see each page.
3. Under **Printer**, choose the printer you want.
4. Set **Copies**, and change the settings if you need to, such as which pages, the paper size or the margins.
5. Choose **Print**.

<figure><a class="step-picture" href="../assets/images/guides/database-10.png"><img src="../assets/images/guides/database-10.png" alt="The Print page in Database, showing a contact record ready to print" width="1200" height="780" loading="lazy"></a></figure>

To use your computer's own print window instead, choose **Use the print window of this computer**. This was checked with a test printer on Linux in December 2026, not yet with a real printer.

## Guide status

**Needs review.** These steps were checked in Database running on Linux in December 2026, and the pictures were taken at the same time. The check did not cover the link choices in “Link two tables” or the file windows in “Bring in or save a copy”. They still need to be checked in an installed copy on Windows, Mac and Linux.

## Need the technical detail?

For product behaviour, file handling and technical boundaries, see the [Brightdesk Database technical reference](../technical/products/database.html).

[Back to Brightdesk Wiki](../index.html)
