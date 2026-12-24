# Apple 3D Website

An Apple iPhone 15 Pro–inspired 3D product website built with Next.js, React Three Fiber, and GSAP. It features a scroll-driven hero, video highlights carousel, an interactive 3D iPhone model viewer (color/size), and animated feature sections.


Link: https://drive.google.com/file/d/1KTdPwuBkWYH_fhqtgmKeVp2HIK0XIO9r/view?usp=sharing

## Screenshots

![Apple 3D Website hero](public/screenshots/main.png)

| Highlights | 3D Model |
| --- | --- |
| ![Highlights section](public/screenshots/Screenshot_20261224_111455.png) | ![3D model viewer](public/screenshots/Screenshot_20261224_111517.png) |

| Features | Details |
| --- | --- |
| ![Features section](public/screenshots/Screenshot_20261224_111529.png) | ![Feature details](public/screenshots/Screenshot_20261224_111544.png) |

## Features

- **Hero** with responsive video (desktop/mobile) and GSAP intro animations
- **Highlights** video carousel with progress indicators and scroll-triggered playback
- **Interactive 3D model** (iPhone 15 Pro) with color and size switching, orbit controls, and smooth GSAP transitions (Three.js / React Three Fiber / Drei)
- **Scroll animations** powered by GSAP + ScrollTrigger
- **Sentry** instrumentation (client/server/edge) for error monitoring, tracing, and session replay
- **Tailwind CSS v4** styling and a small shadcn/ui setup

## Tech Stack

- [Next.js 16](https://nextjs.org/) (App Router) + [React 19](https://react.dev/)
- [Three.js](https://threejs.org/), [@react-three/fiber](https://github.com/pmndrs/react-three-fiber), [@react-three/drei](https://github.com/pmndrs/drei)
- [GSAP](https://gsap.com/) (`@gsap/react`, ScrollTrigger)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Sentry for Next.js](https://docs.sentry.io/platforms/javascript/guides/nextjs/)

## Getting Started

### Prerequisites

- Node.js 20+
- npm

### Install & run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

```bash
npm run dev        # start dev server
npm run build      # production build
npm run start      # start production server
npm run lint       # eslint
npm run typecheck  # tsc --noEmit
```

## Video assets

Large video files are **not** stored in this repository (ignored via `.gitignore` to keep the repo lightweight).

Download the videos from this Google Drive folder and place them in `public/assets/videos/`:

https://drive.google.com/drive/folders/15OcUhg9VfuZc3Rq00ubnKC-1SMnBl_7f?usp=sharing

After downloading, your local folder should contain:

- `public/assets/videos/hero.mp4`
- `public/assets/videos/smallHero.mp4`
- `public/assets/videos/highlight-first.mp4`
- `public/assets/videos/hightlight-sec.mp4`
- `public/assets/videos/hightlight-third.mp4`
- `public/assets/videos/hightlight-fourth.mp4`
- `public/assets/videos/explore.mp4`
- `public/assets/videos/frame.mp4`

## 3D model

The interactive viewer loads the GLB model from `public/models/scene.glb`. If the model file is missing, the UI shows a fallback message instead of crashing.

## Sentry (optional)

Sentry is wired up (`instrumentation-client.ts`, `sentry.server.config.ts`, `sentry.edge.config.ts`, `instrumentation.ts`). To enable it, create `.env.local`:

```env
NEXT_PUBLIC_SENTRY_DSN=your_dsn
# for source-map upload in CI/production builds:
SENTRY_ORG=your_org_slug
SENTRY_PROJECT=your_project_slug
SENTRY_AUTH_TOKEN=your_auth_token
```

A verification page is available at `/sentry-example-page` (and `/api/sentry-example-api`) for testing the integration.

## Project structure

```text
app/                 # Next.js App Router (layout, page, global styles, Sentry example routes)
components/          # UI sections (Hero, Highlights, Model/3D viewer, Features, etc.)
constants/           # Static data (models, sizes, highlight slides, footer links)
public/              # Images, icons, 3D model, screenshots (videos downloaded separately)
utils/               # Asset imports and GSAP animation helpers
```

## Notes

- UI components use [shadcn/ui](https://ui.shadcn.com/). To add a component: `npx shadcn@latest add button`
