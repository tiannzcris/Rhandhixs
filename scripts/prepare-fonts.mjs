// Optional local preparation; normal builds use checked-in font files.
// npm install --prefix .tools/fonts --no-save @fontsource-variable/dm-sans @fontsource-variable/playfair-display
import { mkdir, copyFile, writeFile } from 'node:fs/promises'
import { resolve, join } from 'node:path'
const directory = resolve(import.meta.dirname, '../public/fonts')
const source = resolve(
  import.meta.dirname,
  '../.tools/fonts/node_modules/@fontsource-variable',
)
await mkdir(directory, { recursive: true })
const rules = []
for (const [slug, family, style, target] of [
  ['dm-sans', 'DM Sans', 'normal', 'dm-sans-latin.woff2'],
  [
    'playfair-display',
    'Playfair Display',
    'normal',
    'playfair-display-latin.woff2',
  ],
  [
    'playfair-display',
    'Playfair Display',
    'italic',
    'playfair-display-latin-italic.woff2',
  ],
]) {
  await copyFile(
    join(source, slug, 'files', `${slug}-latin-wght-${style}.woff2`),
    join(directory, target),
  )
  rules.push(
    `@font-face{font-family:'${family}';font-style:${style};font-weight:400 700;font-display:swap;src:url('/fonts/${target}') format('woff2')}`,
  )
}
await copyFile(
  join(source, 'dm-sans/LICENSE'),
  join(directory, 'OFL-DM-Sans.txt'),
)
await copyFile(
  join(source, 'playfair-display/LICENSE'),
  join(directory, 'OFL-Playfair-Display.txt'),
)
await writeFile(
  resolve(import.meta.dirname, '../src/fonts.css'),
  rules.join('\n') + '\n',
)
console.log('Saved three Latin font files and both open font licenses.')
