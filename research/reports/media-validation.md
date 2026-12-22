# Media Validation Report

Generated: 2026-12-22

- Total authorized local assets: 24 (`public/assets/originals/*.jpg`)
- Optimized WebP derivatives: 48 (`public/assets/optimized/*.webp` full + `-sm` half-size variants)
- Failed downloads: 0
- Duplicate SHA-256 checksum warnings: 0
- License source: Free Unsplash License (no Unsplash+ paid images used). Recorded in `research/manifests/assets.json`.
- Video preview reel: `public/assets/videos/slatehouse-reel.mp4` (621,867 bytes, H.264 1280x720 24fps, 8.5s), `slatehouse-reel.webm` (1,087,492 bytes, VP9), and `slatehouse-reel.vtt` (378 bytes English captions). Assembled via FFmpeg from four authorized stills and explicitly labeled as a preview reel.
- Runtime verification: Playwright verified `brokenImgs=0` across all 27 HTTP-200 application routes.
