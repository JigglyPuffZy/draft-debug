import sharp from 'sharp'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')
const input = path.join(root, 'src/assets/logo/dnd-logo-source.png')
const output = path.join(root, 'src/assets/logo/dnd-logo.png')
const faviconOutput = path.join(root, 'public/dnd-logo.png')

function samplePixel(data, width, x, y) {
  const index = (y * width + x) * 4
  return [data[index], data[index + 1], data[index + 2]]
}

function colorDistance(a, b) {
  return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])
}

function isBackground(r, g, b, refs, threshold) {
  for (const ref of refs) {
    if (colorDistance([r, g, b], ref) <= threshold) return true
  }

  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const spread = max - min

  if (max > 238 && spread < 20) return true
  if (r > 188 && g > 182 && b > 168 && spread < 42) return true
  if (r > 170 && g > 165 && b > 150 && r >= g && g >= b && spread < 45) return true

  return false
}

const image = sharp(input).ensureAlpha()
const { data, info } = await image.raw().toBuffer({ resolveWithObject: true })

const refs = [
  samplePixel(data, info.width, 0, 0),
  samplePixel(data, info.width, info.width - 1, 0),
  samplePixel(data, info.width, 0, info.height - 1),
  samplePixel(data, info.width, info.width - 1, info.height - 1),
  samplePixel(data, info.width, Math.floor(info.width / 2), 0),
  samplePixel(data, info.width, Math.floor(info.width / 2), info.height - 1),
]

for (let i = 0; i < data.length; i += 4) {
  const r = data[i]
  const g = data[i + 1]
  const b = data[i + 2]

  if (isBackground(r, g, b, refs, 48)) {
    data[i + 3] = 0
  }
}

const processed = sharp(data, {
  raw: {
    width: info.width,
    height: info.height,
    channels: 4,
  },
}).trim({ threshold: 12 })

await processed.clone().png().toFile(output)
await processed.clone().png().toFile(faviconOutput)

console.log(`Saved transparent logo to ${output}`)
