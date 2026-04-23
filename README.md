# Atelier — cinematic landing

A premium single-page marketing site with a **scroll-scrubbed video hero** rendered as a canvas frame sequence (the pattern used on Apple's AirPods Pro page and Sony Bravia launches).

Vite + React 18 + TypeScript + Tailwind v4 + Framer Motion.

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build
npm run preview    # preview the production build
```

On first boot the hero canvas will render a warm gradient background — the scroll-scrub won't play frames until you generate them (see below). Every other section renders fully without any extra setup.

## Hero frames — generate from your video

The hero is a frame-indexed canvas, not a `<video>` tag. Drop one short video (5–15s works best) and extract stills:

```bash
# 1. Drop your source video at /input/source.mp4 (this folder is gitignored)
mkdir -p input public/frames

# 2. Extract frames with ffmpeg
ffmpeg -i input/source.mp4 \
  -vf "fps=30,scale='min(1920,iw)':'-2':flags=lanczos" \
  -q:v 3 \
  public/frames/frame_%04d.jpg

# 3. Count the frames
ls public/frames | wc -l
```

Then update `FRAME_COUNT` in `src/lib/constants.ts` to match, and reload. Filenames must be zero-padded 4-digit: `frame_0001.jpg`, `frame_0002.jpg`, …

### WebP (optional, ~40% smaller)

```bash
for f in public/frames/*.jpg; do
  cwebp -q 82 "$f" -o "${f%.jpg}.webp" && rm "$f"
done
```

Then set `FRAME_EXT = "webp"` in `src/lib/constants.ts`.

### Size warning

If you deploy to Vercel's hobby tier (25 MB function limit), keep total frames under 20 MB. WebP at quality 82 plus 240 frames at 1080p generally lands around 8–12 MB.

## Structure

```
src/
  App.tsx                       # page composition
  main.tsx                      # entry
  index.css                     # tokens, Tailwind theme, liquid-glass utilities
  components/
    ScrubSequence.tsx           # canvas frame renderer (the signature interaction)
    Navbar.tsx
    Hero.tsx
    ServicesBento.tsx
    Pourquoi.tsx
    Process.tsx
    Stats.tsx
    Testimonials.tsx
    Faq.tsx
    CtaFooter.tsx
    BlurText.tsx                # reusable word-stagger animation
    ui/{button,accordion}.tsx   # shadcn primitives
  lib/
    constants.ts                # all copy, palette, frame count — the single source of truth
    utils.ts
public/
  frames/                       # frame_0001.jpg … (generated)
  logo.svg
```

## Customising

All copy, links, colours, and media URLs live in `src/lib/constants.ts`. Change a string there and it propagates everywhere.

The palette is defined as raw HSL triplets in `src/index.css` under `:root`. Change `--ink`, `--cream`, `--ochre`, `--terra` to reskin the entire site.

## Accessibility & performance notes

- Hero canvas is `aria-hidden` with a `sr-only` summary alongside.
- Scrub respects `prefers-reduced-motion` — draws a single mid-sequence frame instead of animating.
- First frame is priority-preloaded in `index.html` for LCP.
- Stats and CTA video backgrounds use muted `<video>` elements with `playsInline` and `poster` for low jank.
