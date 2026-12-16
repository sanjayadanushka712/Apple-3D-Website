# Apple 3D Website

A 3D Apple-style product website built with Next.js.

## Getting started

Install dependencies and run the development server:

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Video assets

The video files used by the site are not stored in this repository (they are ignored via `.gitignore` to keep the repo lightweight).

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

## Notes

- UI components use [shadcn/ui](https://ui.shadcn.com/). To add a component:

```bash
npx shadcn@latest add button
```
