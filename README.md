# Ben Gregory John Portfolio

A responsive single-page application built with React, TypeScript, and Three.js.

**Check it out at**: **[Ben Gregory John](http://bengregoryjohn.s3-website.ap-south-1.amazonaws.com/)**


## Tech Stack

| Layer | Technology |
|---|---|
| UI Framework | React (functional components + hooks) |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| 3D Graphics | Three.js + React Three Fiber |
| Animation | Framer Motion |
| Language | TypeScript |

## Project Structure

```
src/
├── components/       # Section components (Skills, Projects, Certifications)
└── data/             # Content and configuration separated from presentation logic
```

## Getting Started

**Prerequisites:** Node.js

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

## Deployment

```bash
npm run build
```

Outputs static assets to `dist/`, ready for deployment to any static host (e.g., AWS S3, Vercel, Netlify).