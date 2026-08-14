// 生成应用占位图标 resources/icon.png（512x512，蓝紫渐变）
// 运行方式：node scripts/generate-icon.js
const zlib = require('zlib')
const fs = require('fs')
const path = require('path')

const size = 512
const top = { r: 24, g: 144, b: 255 } // #1890ff（Ant Design 主色）
const bottom = { r: 0, g: 80, b: 179 } // #0050b3

// 生成 RGBA 像素数据（垂直渐变）
const raw = Buffer.alloc(size * (1 + size * 4))
for (let y = 0; y < size; y++) {
  const rowStart = y * (1 + size * 4)
  raw[rowStart] = 0 // filter type: none
  const t = y / (size - 1)
  const r = Math.round(top.r + (bottom.r - top.r) * t)
  const g = Math.round(top.g + (bottom.g - top.g) * t)
  const b = Math.round(top.b + (bottom.b - top.b) * t)
  for (let x = 0; x < size; x++) {
    const o = rowStart + 1 + x * 4
    raw[o] = r
    raw[o + 1] = g
    raw[o + 2] = b
    raw[o + 3] = 255
  }
}

const idat = zlib.deflateSync(raw)

// CRC32 表驱动实现
function crc32(buf) {
  const table = []
  for (let n = 0; n < 256; n++) {
    let c = n
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    }
    table[n] = c >>> 0
  }
  let crc = 0xffffffff
  for (let i = 0; i < buf.length; i++) {
    crc = table[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8)
  }
  return (crc ^ 0xffffffff) >>> 0
}

function chunk(type, data) {
  const len = Buffer.alloc(4)
  len.writeUInt32BE(data.length, 0)
  const typeBuf = Buffer.from(type, 'ascii')
  const body = Buffer.concat([typeBuf, data])
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(crc32(body), 0)
  return Buffer.concat([len, body, crc])
}

const ihdr = Buffer.alloc(13)
ihdr.writeUInt32BE(size, 0)
ihdr.writeUInt32BE(size, 4)
ihdr[8] = 8 // bit depth
ihdr[9] = 6 // color type: RGBA
ihdr[10] = 0 // compression
ihdr[11] = 0 // filter
ihdr[12] = 0 // interlace

const png = Buffer.concat([
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
  chunk('IHDR', ihdr),
  chunk('IDAT', idat),
  chunk('IEND', Buffer.alloc(0))
])

const out = path.resolve(__dirname, '../resources/icon.png')
fs.mkdirSync(path.dirname(out), { recursive: true })
fs.writeFileSync(out, png)
console.log(`icon written: ${out} (${png.length} bytes)`)
