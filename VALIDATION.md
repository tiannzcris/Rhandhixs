# Validation — October 30, 2026

## Passed

- `npm run typecheck` — TypeScript completed without errors.
- `npm run lint` — ESLint completed without errors or warnings.
- `npm run build` — production build completed; Vite generated `dist/`.
- Production JavaScript: 250.69 kB (77.45 kB gzip); CSS: 29.95 kB (7.02 kB gzip). Entire output, including videos and fonts: approximately **13.37 MiB**, 22 files.
- All 11 supplied source files retained their recorded SHA-256 hashes. No unredacted original images or `reference-assets/` directory appear in `dist/`. A direct original-asset request to the development server returned HTTP 403.
- Both original videos inspected using FFprobe and 12 sampled frames each. Posters were generated from their footage. All public certificate masks visually reviewed; signatures and the requested sensitive fields concealed.

## Browser checks actually run

Automated headless **Google Chrome** checks ran against the local development preview and, after the production build, the actual `dist/` preview. Final results are in ignored `.qa/browser-report.json`; full-page screenshots are `.qa/portfolio-360.png`, `.qa/portfolio-768.png`, and `.qa/portfolio-1440.png`.

| Check                                       | Result                                                                                         |
| ------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Layout at 360, 768, and 1440 px             | No horizontal overflow; all images loaded                                                      |
| Automated axe WCAG 2 A/AA and 2.1 AA checks | Zero violations at all three widths                                                            |
| Semantic structure                          | One main heading; labeled sections and navigation                                              |
| Mobile navigation                           | Enter opens, Escape closes and restores toggle focus; section link closes menu                 |
| Sticky section navigation                   | Project target lands below the header with the intended offset                                 |
| Eight image viewers                         | Each opens, loads, enlarges, fits, and closes with Escape                                      |
| Dialog keyboard behavior                    | Focus remains inside through repeated Tab presses and returns to the trigger on close          |
| Both video players                          | Correct orientation, native controls, `playsInline`, metadata-only preload, no autoplay        |
| Video playback and cleanup                  | Playback progresses; closing pauses the retained video element and removes the player          |
| Initial video loading                       | No video elements or MP4 requests before opening a viewer                                      |
| Simulated failed video request              | Readable error state; retry succeeds after the request is restored                             |
| Email                                       | Correct `mailto:racadagds@gmail.com` target; copy writes the correct address and shows success |
| Clipboard denial                            | Readable manual-copy/email fallback feedback                                                   |
| Phone                                       | No telephone link rendered by default                                                          |
| Reduced motion                              | Smooth scrolling and entrance transitions disabled                                             |
| Asset/network/console health                | No missing assets, failed responses, or runtime/console errors in normal browsing              |

Desktop, tablet, and mobile screenshots were visually inspected, including the portrait, complete design board, video posters, award cards, certificate previews, and contact section. Initial contrast, anchor-spacing, and focus-wrap findings were corrected and rechecked.

## Limits and content notes

- Real iOS/Android devices, Safari, Firefox, and screen-reader speech output were not tested. Automated accessibility results are not a comprehensive accessibility certification.
- Video playback was tested muted. Audio was retained from the original files but not separately listened to or transcribed. No subtitle files were supplied or fabricated.
- No uncertainty remains in the two video-to-project mappings. No specific production tool, client, role, or presentation title was inferred.
- No image was supplied for the AY 2023–2024 award; it intentionally remains a text-only card.
- The Level 2 TOPCIT certificate’s “Senior” typo is preserved in its image and explained in the viewer. Website text uses Randy’s correct name.
- Original certificate photography and design-board resolution limit how much detail enlargement can reveal.
- The connected browser UI had no available browser surface for a user-facing tab. Local Chrome automation and saved screenshots supplied browser QA.
- No Git repository was initialized in this folder, no remote was configured, no commit/push was made, and no Vercel deployment was attempted. GitHub/Vercel live behavior must be checked after the owner deploys. The local QA server is stopped at handoff; use `npm run dev` to reopen the site.
