---
layout: technical
title: Brightdesk Planner technical reference
description: Planner's plan, bucket and task model, task filters and bucket deletion behaviour.
permalink: /technical/products/planner.html
---

<img class="technical-product-icon" src="../../assets/images/product-icons/planner.svg" alt="Brightdesk Planner application icon" width="80" height="80" loading="lazy">

# Planner technical reference

Planner keeps plans, buckets and tasks. Everything you make stays on your computer.

## What a task holds

Title, description, bucket, priority, progress, start and due dates, who it is for, labels, a checklist, smaller tasks inside it, files, comments, a repeat, tasks it waits for, its history, and fields of your own.

## Views

| View | What it shows |
| --- | --- |
| Board | Tasks in buckets |
| Grid | A table |
| Schedule | A month calendar |
| Timeline | Bars across days, weeks or months, with milestones and the critical path |
| Sprints | A backlog beside your sprints |
| People | Each person's tasks beside each other |
| Goals | What the plan is for, and how far each goal is |
| Charts | Progress by bucket, priority and person |

## Tasks that wait

The timeline draws a line between two tasks that depend on each other. A task that would start too early moves along by itself.

## Files

| What Brightdesk does | Kinds of file |
| --- | --- |
| Opens | Microsoft Project files (`.mpp` from Project 2007 or later, and `.xml`) |
| Saves a copy as | PDF and the plan as CSV |

To save a copy, choose **File**, then **Export**.

<figure><a class="step-picture" href="../../assets/images/guides/export-planner.png"><img src="../../assets/images/guides/export-planner.png" alt="The Export page in Planner, with the kinds of file it can save" width="1200" height="780" loading="lazy"></a></figure>

## Limits

- From a Microsoft Project file, costs, baselines and some kinds of link are left out. A file with a password is not opened.
- A plan needs at least one bucket. When you remove a bucket, its tasks move to another one.
- A name on a task is only words. Planner does not send that person a message.
- Attached files can be up to 25 MB each.
- In the version checked in December 2026, pressing **Enter** added a checklist step twice. **Tab** adds it once.

## Related information

- [Planner full guide](../../products/planner.html)
- [Planner examples with pictures](../../examples/planner.html)
- [File formats](../file-formats.html)
- [Data and privacy](../data-and-privacy.html)
