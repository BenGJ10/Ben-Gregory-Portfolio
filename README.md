# Ben Gregory John — Portfolio

A production-grade, responsive portfolio application showcasing backend engineering, cloud architecture, and scalable system design projects. Built with modern frontend technologies and deployed on AWS with a globally distributed architecture.

**Live URL:** [**bengregoryjohn.in**](https://bengregoryjohn.in)

---

## Overview

This portfolio is designed to reflect a strong focus on **backend systems, cloud-native development, and scalable architecture**. It highlights real-world projects, technical depth, and engineering principles, while maintaining a clean, performant, and interactive user experience.

---

## Tech Stack

| Layer        | Technology                           |
| ------------ | ------------------------------------ |
| UI Framework | React (Functional Components, Hooks) |
| Language     | TypeScript                           |
| Build Tool   | Vite                                 |
| Styling      | Tailwind CSS                         |
| Animation    | Framer Motion                        |
| Fonts        | Instrument Serif, Inter, JetBrains Mono (self-hosted via @fontsource) |
| Icons        | Simple Icons (generated locally), Lucide |

---

## Architecture & Deployment

The application is deployed using a **scalable and cost-efficient AWS architecture**:

* **Amazon S3** – Static asset hosting
* **Amazon CloudFront** – CDN for global content delivery and low latency
* **Amazon Route 53** – Domain management and DNS routing

This setup ensures high availability, fast load times, and reliable global access.

---

## Features

* Fully responsive, single-page application

* "Paper & Ink" design system with a single accent colour, editorial typography and restrained motion

* Architecture diagram for every project, generated from data so all figures share one format

* Live GitHub star and fork counts for open-source notes, with cached fallbacks

* All content kept in typed data files under `src/data/`

* Optimized build and asset delivery via Vite and CloudFront

---

## Project Structure

```
src/
├── components/
│   ├── layout/       # Navbar, Footer
│   ├── sections/     # Hero, About, Experience, Projects, OpenSource, Skills, Credentials, Contact
│   └── ui/           # Reveal, SectionHeader, Monogram, BrandIcon, ProjectDiagram
├── data/             # All site content (profile, projects, skills, credentials…)
├── lib/              # useGitHubStats, motion helpers
└── assets/           # Photo, logos, AWS badges, generated brand icons
scripts/
└── gen-icons.mjs     # Regenerates src/assets/icons/brands.ts from simple-icons
```

---

## Local Development

### Prerequisites

* Node.js (v16 or higher)

### Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`.

---

## Build & Deployment

```bash
# Create production build
npm run build
```

The optimized static assets are generated in the `dist/` directory and can be deployed to any static hosting platform.

---

## Engineering Focus

This portfolio emphasizes:

* Scalable system design thinking
* Clean and maintainable code structure
* Performance optimization and efficient asset delivery
* Cloud-native deployment practices on AWS

---

## Contact

**Ben Gregory John**
Backend Systems Engineer | Cloud & Distributed Systems

* Website: [bengregoryjohn.in](https://bengregoryjohn.in)

* Email: [bengregoryjohn2005@gmail.com](mailto:bengregoryjohn2005@gmail.com)


---
