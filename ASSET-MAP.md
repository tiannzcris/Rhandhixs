# Asset map and inspection notes

Every original is preserved under ignored `reference-assets/`. All paths below are relative to that folder. Public copies are under `public/media/`. No stock assets, fabricated projects, or substitute portraits were used.

| Original                                                                    | Public display copy                                            | Use                                                                                                |
| --------------------------------------------------------------------------- | -------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `profile.jpg`                                                               | `randy-racadag-portrait.webp`                                  | Hero portrait; face visible, original preserved                                                    |
| `promotionalcontent/871213241_1649387510117618_2734153665074332352_n.jpg`   | `matcha-bloom-design-board.webp`                               | Complete Matcha Bloom Café academic design board; full-image viewer                                |
| `promotionalcontent/7882de08-ae34-4b26-87a4-12fa56ce521a.mp4`               | `promotional-content.mp4` and `promotional-video-poster.webp`  | Promotional Content Video; poster from 00:14                                                       |
| `cinematicvideo/28937362-a0d0-49e1-be17-29aec3d15db7.mp4`                   | `cinematic-camera-shots.mp4` and `cinematic-video-poster.webp` | Cinematic Video — Camera Shots & Composition; poster from 00:40                                    |
| `certificate&seminars/7a54ed4d-f1b2-4fb0-b210-2eaa2a8608af.jpg`             | `deans-lister-2024-2025.webp`                                  | Dean’s Lister — Outstanding Level (Bronze), AY 2024–2025                                           |
| `certificate&seminars/4f28aaae-c5ae-4c37-a52b-0926b8b6ee19.jpg`             | `deans-list-2025-2026-redacted.webp`                           | Dean’s Lister — Bronze Awardee, AY 2025–2026; signatures concealed                                 |
| `certificate&seminars/5455e680-7c59-4f7e-bc44-a8a7ec8de642.jpg`             | `natmilcon-presenter-2026-redacted.webp`                       | NatMILCon presenter recognition, October 23–24, 2026; signatures and background QR codes concealed |
| `certificate&seminars/864782121_2210118213552582_1886653937294642263_n.jpg` | `topcit-level-1-redacted.webp`                                 | TOPCIT Level 1, 108/1000, December 10, 2025                                                        |
| `certificate&seminars/871096931_1157484173301107_7091523857931360645_n.jpg` | `topcit-level-2-redacted.webp`                                 | TOPCIT Level 2, 255/1000, July 23, 2026                                                            |
| `certificate&seminars/869719632_1458411646235805_506222440185465977_n.jpg`  | `serverless-seminar-2025-redacted.webp`                        | Serverless architecture seminar attendance, September 30, 2025; signature concealed                |
| `certificate&seminars/866059657_1794291225023190_3442482316436050915_n.jpg` | `ai-cybersecurity-2026-redacted.webp`                          | AI in Cybersecurity participation, January 8, 2026; signatures concealed                           |

The AY 2023–2024 Bronze Awardee card is text-based because no corresponding image was supplied. No later certificate is reused for it.

## Video review and sizes

Both videos were inspected with FFprobe and 12 distributed frames each (24 frames total). The sampled frames, metadata, and source SHA-256 hashes are recorded in ignored `.qa/`. Browser playback was also exercised. Original audio streams were retained; no background track was added. Audio content was not transcribed or separately reviewed.

| Video                  | Original bytes / MiB   | Public bytes / MiB   | Duration            | Format                                                                                                       |
| ---------------------- | ---------------------- | -------------------- | ------------------- | ------------------------------------------------------------------------------------------------------------ |
| Promotional content    | 42,284,517 / 40.33 MiB | 7,116,283 / 6.79 MiB | 36.67 seconds       | Portrait; source 1080 × 1920, public 720 × 1280                                                              |
| Cinematic camera shots | 73,105,460 / 69.72 MiB | 5,330,449 / 5.08 MiB | About 60.03 seconds | Wide landscape; source 2446 × 1080; encoded 1280 × 566, browser display accounts for the source aspect ratio |

Public videos use H.264/AAC, MP4 fast-start metadata, and preserved aspect ratios. They total approximately **11.87 MiB**, versus **110.04 MiB** for the originals. Neither full MP4 is requested on the initial page load.

Observed promotional footage shows whisking matcha, pouring into iced glasses, stirring, and serving drinks, with promotional text. No claim is made about a specific client, an operating café, production tools, authorship of individual source clips, team role, or business results.

Observed cinematic footage shows a person at a desk with a laptop, notebook, and small fan. Verified framing includes wide views, over-the-shoulder views, writing close-ups, and a closer face-level view. The website describes only those visible techniques. **There is no unresolved file-to-project mapping uncertainty.**

## Public certificate copies

TOPCIT copies conceal birthdates, certificate numbers, top-right verification marks, bottom verification blocks, and seals. Other certificate copies conceal signatures; some nearby signatory text is also covered where the signature overlaps it. The recipient, award/assessment result, and event details remain visible. Flat opaque masks are baked into new WebP files; they are not removable CSS overlays. Public WebP files contain no original EXIF metadata.

The Level 2 certificate’s erroneous “Senior” wording remains unchanged. The viewer explains the discrepancy and the site text uses **Randy Jr. D. Racadag**. The serverless seminar title is reproduced as supplied, including “for enhance.” AI seminar organizations are limited to names visible on the certificate; the PSITE Bicol Region logo is described as appearing on the certificate, without claiming a specific organizing role.

The photographed certificates retain their original perspective and image quality; enlarging cannot restore detail that was absent in the source.

## Repository and hosting considerations

The optimized files are suitable for keeping in this small repository. GitHub warns about individual files over 50 MiB and blocks files over 100 MiB; browser uploads are limited to 25 MiB. The original cinematic file exceeds the warning threshold, but both public copies are below all three thresholds. [GitHub file limits](https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github).

Vercel documents a 100 MB Hobby source-upload limit for its **CLI**, not a blanket 100 MB limit on each static asset or Git-imported site. This project is intended for GitHub integration, and its optimized media is well below that CLI total as well. Video views still consume the hosting plan’s transfer allowance. [Vercel limits](https://vercel.com/docs/limits).

External video hosting is not needed for this implementation. Reassess only if the library or traffic grows. Neither original videos nor unredacted certificates should be added to the repository.
