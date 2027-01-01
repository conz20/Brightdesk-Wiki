---
layout: technical
title: Brightdesk system overview
description: The computer you need for Brightdesk, with minimum and recommended system requirements, and how the Suite and its ten products fit together.
permalink: /technical/system-overview.html
---

# System overview

Brightdesk is ten products and a Suite. Each product is its own program, with its own installer, window and files. The Suite helps you install, open, update and remove them. It does not run a product inside itself, and the products work without it.

## What your computer needs

Brightdesk runs on **Windows, Mac and Linux** computers. It does not run on phones or tablets.

**Minimum** means Brightdesk should open and work, with one or two products open. **Recommended** means it should stay quick with several open.

### Windows

| Part | Minimum | Recommended |
| --- | --- | --- |
| Windows version | Windows 10, 64-bit | Windows 11 |
| Processor | 64-bit Intel or AMD, 2 cores | 64-bit Intel or AMD, 4 cores or more |
| Memory (RAM) | 4 GB | 8 GB |
| Free space, one product | 2 GB | 4 GB |
| Free space, everything | 10 GB | 15 GB |
| Screen | 1280 × 720 | 1920 × 1080 |

There is no separate version for Windows computers with an Arm processor.

### Mac

| Part | Minimum | Recommended |
| --- | --- | --- |
| macOS version | macOS 13 Ventura | The newest macOS your Mac can run |
| Processor | Intel, or Apple silicon (M1 or later) | Apple silicon (M1 or later) |
| Memory (RAM) | 4 GB | 8 GB |
| Free space, one product | 4 GB | 6 GB |
| Free space, everything | 20 GB | 30 GB |
| Screen | 1280 × 720 | 1920 × 1080 |

A Mac needs more space because each product holds both the Intel and the Apple silicon version.

### Linux

| Part | Minimum | Recommended |
| --- | --- | --- |
| Linux version | A 64-bit Ubuntu, Debian or Fedora that still gets updates | Ubuntu 24.04 LTS or later |
| Processor | 64-bit Intel or AMD, 2 cores | 64-bit Intel or AMD, 4 cores or more |
| Memory (RAM) | 4 GB | 8 GB |
| Free space, one product | 2 GB | 4 GB |
| Free space, everything | 10 GB | 15 GB |
| Screen | 1280 × 720 | 1920 × 1080 |

Ubuntu and Debian can use the `.deb` installer. Fedora and others use the AppImage. There is no version for Arm processors.

### What each product uses

Every product runs on the same computers. Pages and Sheets use the most memory, and Notes takes the most space.

| Product | Space once installed | Memory while working |
| --- | --- | --- |
| Pages | 0.6 GB | 670 MB |
| Sheets | 0.6 GB | 670 MB |
| Decks | 0.6 GB | 450 MB |
| Notes | 0.7 GB | 450 MB |
| Database | 0.6 GB | 450 MB |
| Forms | 0.6 GB | 450 MB |
| Lists | 0.6 GB | 450 MB |
| Planner | 0.6 GB | 460 MB |
| To Do | 0.6 GB | 450 MB |
| Workspace | 0.6 GB | 450 MB |
| Brightdesk Suite | 0.4 GB | 310 MB |

With all ten products open at once, expect them to use about 5 GB of memory. If you work that way, choose a computer with 16 GB.

### Other things to know

- **Internet:** only to download Brightdesk, its updates and extras such as more languages. Your everyday work does not need it.
- **Microphone:** only if you want to dictate. Dictation understands 19 languages, and you choose which one in the dictation bar.
- **Printer:** only if you want to print on paper.
- **Graphics card:** you do not need a special one.

### How we worked this out

The oldest Windows and macOS versions, and the kinds of processor, come from the software Brightdesk is built with and from how its installers are made. The space and memory in the product table were measured on Ubuntu 24.04 in December 2026, with small sample files. Bigger files use more. The other amounts are our advice, with room to spare.

No Brightdesk installer has been released yet, and these amounts have not been tried on a real Windows computer or Mac. We will check them again before the first release.

## Product model

| Layer | Responsibility |
| --- | --- |
| Brightdesk Suite | Home, installing and opening products, updates, and language settings |
| Product | Making and changing one kind of work |
| Local project and product data | Work created by the customer and retained on their device |

The ten customer products are Pages, Sheets, Decks, Notes, Database, Forms, Lists, Planner, To Do and Workspace. Brightdesk-AI is engineering tooling and is not a customer product.

## Window behaviour

- The Suite Home window remains available while a product is open.
- Choosing **Open** on a product card opens that product in its own window.
- Closing one product window does not close the Suite window or the other product windows.

The Help website is not part of this runtime model. It is a separate, read-only website that provides written guidance.

## Local-first boundary

Brightdesk is designed to keep customer work on the customer's device. It does not require customer accounts, online sign-in, cloud sync or a paid licence to use the products.

This reference describes the customer-facing product boundary. It does not publish private build pipelines, internal service endpoints, source repository details or maintainer credentials.

## Related references

- [File formats and product routing](file-formats.html)
- [Data and privacy](data-and-privacy.html)
- [Everyday Help: get started with Suite](../customer-start-here.html)
