// Optional, local-only media preparation. See README before regenerating copies.
// No original file is changed; the output contains no original EXIF metadata.
import { createRequire } from 'node:module'
import { mkdir, readFile, writeFile, stat } from 'node:fs/promises'
import { resolve, join } from 'node:path'
import { spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'

const require = createRequire(import.meta.url)
const sharp = require('../.tools/node_modules/sharp')
const ffmpeg = require('../.tools/node_modules/ffmpeg-static')
const ffprobe = require('../.tools/node_modules/ffprobe-static').path
const root = resolve(import.meta.dirname, '..')
const source = join(root, 'reference-assets')
const output = join(root, 'public', 'media')
const qa = join(root, '.qa')
await mkdir(output, { recursive: true })
await mkdir(qa, { recursive: true })
const certificates = 'certificate&seminars/'
const imageJobs = [
  ['profile.jpg', 'randy-racadag-portrait.webp', []],
  [
    'promotionalcontent/871213241_1649387510117618_2734153665074332352_n.jpg',
    'matcha-bloom-design-board.webp',
    [],
  ],
  [
    certificates + '7a54ed4d-f1b2-4fb0-b210-2eaa2a8608af.jpg',
    'deans-lister-2024-2025.webp',
    [],
  ],
  [
    certificates + '4f28aaae-c5ae-4c37-a52b-0926b8b6ee19.jpg',
    'deans-list-2025-2026-redacted.webp',
    [
      [277, 805, 88, 96],
      [420, 875, 278, 121],
    ],
  ],
  [
    certificates + '5455e680-7c59-4f7e-bc44-a8a7ec8de642.jpg',
    'natmilcon-presenter-2026-redacted.webp',
    [
      [817, 675, 170, 89],
      [1228, 511, 132, 91],
      [1792, 190, 101, 170],
      [1459, 305, 78, 107],
    ],
  ],
  [
    certificates + '864782121_2210118213552582_1886653937294642263_n.jpg',
    'topcit-level-1-redacted.webp',
    [
      [467, 211, 213, 52],
      [467, 272, 213, 53],
      [1040, 45, 158, 90],
      [698, 1204, 107, 108],
      [35, 1471, 1150, 206],
    ],
  ],
  [
    certificates + '871096931_1157484173301107_7091523857931360645_n.jpg',
    'topcit-level-2-redacted.webp',
    [
      [467, 210, 213, 52],
      [467, 271, 213, 53],
      [1040, 45, 158, 90],
      [698, 1204, 107, 108],
      [35, 1468, 1150, 207],
    ],
  ],
  [
    certificates + '869719632_1458411646235805_506222440185465977_n.jpg',
    'serverless-seminar-2025-redacted.webp',
    [[393, 670, 118, 69]],
  ],
  [
    certificates + '866059657_1794291225023190_3442482316436050915_n.jpg',
    'ai-cybersecurity-2026-redacted.webp',
    [
      [177, 761, 85, 54],
      [565, 702, 170, 102],
      [981, 725, 104, 123],
    ],
  ],
]
const report = { images: [], videos: [] }
for (const [inputName, outputName, masks] of imageJobs) {
  const input = join(source, inputName)
  const metadata = await sharp(input).metadata()
  let pipeline = sharp(input).rotate()
  if (masks.length) {
    const overlay = `<svg width="${metadata.width}" height="${metadata.height}" xmlns="http://www.w3.org/2000/svg">${masks.map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#d9dfd3"/><text x="${x + w / 2}" y="${y + h / 2 + 4}" text-anchor="middle" font-family="Arial,sans-serif" font-size="11" fill="#3d5143">PRIVATE</text>`).join('')}</svg>`
    pipeline = pipeline.composite([{ input: Buffer.from(overlay) }])
  }
  await pipeline
    .webp({ quality: inputName === 'profile.jpg' ? 76 : 88, effort: 6 })
    .toFile(join(output, outputName))
  report.images.push({
    source: inputName,
    output: outputName,
    width: metadata.width,
    height: metadata.height,
    redactions: masks.length,
    bytes: (await stat(join(output, outputName))).size,
    originalSha256: createHash('sha256')
      .update(await readFile(input))
      .digest('hex'),
  })
}
function run(binary, args) {
  const result = spawnSync(binary, args, {
    encoding: 'utf8',
    windowsHide: true,
    maxBuffer: 16 * 1024 * 1024,
  })
  if (result.status !== 0)
    throw new Error(
      result.stderr || result.error?.message || 'Media tool failed',
    )
  return result.stdout
}
const videoJobs = [
  [
    'promotionalcontent/7882de08-ae34-4b26-87a4-12fa56ce521a.mp4',
    'promotional-content.mp4',
    'promotional-video-poster.webp',
  ],
  [
    'cinematicvideo/28937362-a0d0-49e1-be17-29aec3d15db7.mp4',
    'cinematic-camera-shots.mp4',
    'cinematic-video-poster.webp',
  ],
]
const inspectOnly = process.argv.includes('--inspect')
if (process.argv.includes('--images-only')) {
  const previous = JSON.parse(
    await readFile(join(qa, 'media-report.json'), 'utf8'),
  )
  await writeFile(
    join(qa, 'media-report.json'),
    JSON.stringify({ ...previous, images: report.images }, null, 2),
  )
  console.log('Public image copies refreshed.')
  process.exit(0)
}
for (const [inputName, outputName, posterName] of videoJobs) {
  const input = join(source, inputName)
  const metadata = JSON.parse(
    run(ffprobe, [
      '-v',
      'error',
      '-show_format',
      '-show_streams',
      '-of',
      'json',
      input,
    ]),
  )
  const stream = metadata.streams.find(
    (stream) => stream.codec_type === 'video',
  )
  const duration = Number(metadata.format.duration)
  // Sample 12 distributed frames, including the beginning and ending.
  const frames = []
  for (let i = 0; i < 12; i++) {
    const seconds = Math.min(duration - 0.2, Math.max(0.2, (duration * i) / 12))
    const framePath = join(qa, `${outputName}-${i}.jpg`)
    run(ffmpeg, [
      '-hide_banner',
      '-loglevel',
      'error',
      '-y',
      '-ss',
      String(seconds),
      '-i',
      input,
      '-frames:v',
      '1',
      '-vf',
      'scale=480:-2',
      framePath,
    ])
    frames.push(framePath)
  }
  const tileHeight = Math.round((480 * stream.height) / stream.width)
  const sheet = sharp({
    create: {
      width: 480 * 3,
      height: (tileHeight + 30) * 4,
      channels: 3,
      background: '#f2f3ed',
    },
  })
  const composites = []
  for (let i = 0; i < frames.length; i++) {
    const top = Math.floor(i / 3) * (tileHeight + 30)
    const left = (i % 3) * 480
    composites.push({
      input: await sharp(frames[i])
        .resize(480, tileHeight, { fit: 'contain' })
        .toBuffer(),
      top,
      left,
    })
    const time = Math.round((duration * i) / 12)
    composites.push({
      input: Buffer.from(
        `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="30"><text x="12" y="20" font-size="14" font-family="Arial" fill="#173e32">${Math.floor(time / 60)}:${String(time % 60).padStart(2, '0')}</text></svg>`,
      ),
      top: top + tileHeight,
      left,
    })
  }
  await sheet
    .composite(composites)
    .jpeg({ quality: 88 })
    .toFile(join(qa, outputName + '-contact-sheet.jpg'))
  const posterPath = join(qa, posterName + '.png')
  const portrait = stream.height > stream.width
  const scale = portrait
    ? "scale=w='min(720,iw)':h='min(1280,ih)':force_original_aspect_ratio=decrease:force_divisible_by=2"
    : "scale=w='min(1280,iw)':h='min(720,ih)':force_original_aspect_ratio=decrease:force_divisible_by=2"
  run(ffmpeg, [
    '-hide_banner',
    '-loglevel',
    'error',
    '-y',
    '-ss',
    portrait ? '14' : '40',
    '-i',
    input,
    '-frames:v',
    '1',
    '-vf',
    scale,
    posterPath,
  ])
  await sharp(posterPath).webp({ quality: 86 }).toFile(join(output, posterName))
  if (!inspectOnly) {
    console.log(
      `Encoding ${outputName} (${duration.toFixed(1)}s, ${stream.width}×${stream.height})`,
    )
    run(ffmpeg, [
      '-hide_banner',
      '-loglevel',
      'error',
      '-y',
      '-i',
      input,
      '-map',
      '0:v:0',
      '-map',
      '0:a?',
      '-vf',
      scale,
      '-c:v',
      'libx264',
      '-preset',
      'medium',
      '-crf',
      '25',
      '-pix_fmt',
      'yuv420p',
      '-c:a',
      'aac',
      '-b:a',
      '128k',
      '-movflags',
      '+faststart',
      '-map_metadata',
      '-1',
      join(output, outputName),
    ])
  }
  report.videos.push({
    source: inputName,
    output: outputName,
    poster: posterName,
    originalBytes: (await stat(input)).size,
    outputBytes: inspectOnly
      ? null
      : (await stat(join(output, outputName))).size,
    duration,
    width: stream.width,
    height: stream.height,
    videoCodec: stream.codec_name,
    audio: metadata.streams
      .filter((s) => s.codec_type === 'audio')
      .map((s) => s.codec_name),
    originalSha256: createHash('sha256')
      .update(await readFile(input))
      .digest('hex'),
  })
  console.log(`${outputName}: inspected ${frames.length} frames`)
}
await writeFile(join(qa, 'media-report.json'), JSON.stringify(report, null, 2))
console.log(JSON.stringify(report, null, 2))
