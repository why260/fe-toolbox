// JSON format
export function formatJson(input, indent = 2) {
  const parsed = JSON.parse(input)
  return JSON.stringify(parsed, null, indent)
}

export function compressJson(input) {
  const parsed = JSON.parse(input)
  return JSON.stringify(parsed)
}

export function validateJson(input) {
  try {
    JSON.parse(input)
    return { valid: true }
  } catch (e) {
    return { valid: false, error: e.message }
  }
}

// Base64 (UTF-8 safe)
function toBinary(bytes) {
  let binary = ''
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i])
  }
  return binary
}

function fromBinary(binary) {
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i)
  }
  return bytes
}

export function encodeBase64(str) {
  const bytes = new TextEncoder().encode(str)
  return btoa(toBinary(bytes))
}

export function decodeBase64(str) {
  try {
    const bytes = fromBinary(atob(str.trim()))
    return new TextDecoder().decode(bytes)
  } catch {
    throw new Error('无效的 Base64 字符串')
  }
}

// URL encode/decode
export function encodeUrlComponent(str) {
  return encodeURIComponent(str)
}

export function encodeUrl(str) {
  return encodeURI(str)
}

export function decodeUrl(str) {
  try {
    return decodeURIComponent(str)
  } catch {
    throw new Error('无效的 URL 编码字符串')
  }
}

// Timestamp convert
export function timestampToDate(ts) {
  const num = Number(ts)
  if (isNaN(num)) throw new Error('无效的时间戳')
  const ms = num > 9999999999 ? num : num * 1000
  const d = new Date(ms)
  return {
    iso: d.toISOString(),
    local: d.toLocaleString('zh-CN'),
    utc: d.toUTCString()
  }
}

export function dateToTimestamp(dateStr) {
  const d = new Date(dateStr)
  if (isNaN(d.getTime())) throw new Error('无效的日期')
  return {
    seconds: Math.floor(d.getTime() / 1000),
    milliseconds: d.getTime()
  }
}

// Color conversion
export function hexToRgb(hex) {
  hex = hex.replace('#', '')
  if (hex.length === 3) hex = hex.split('').map(c => c + c).join('')
  const num = parseInt(hex, 16)
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255
  }
}

export function rgbToHex(r, g, b) {
  return '#' + [r, g, b].map(x => {
    const h = x.toString(16)
    return h.length === 1 ? '0' + h : h
  }).join('')
}

export function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255
  const max = Math.max(r, g, b), min = Math.min(r, g, b)
  let h = 0, s = 0
  const l = (max + min) / 2
  if (max !== min) {
    const d = max - min
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break
      case g: h = ((b - r) / d + 2) / 6; break
      case b: h = ((r - g) / d + 4) / 6; break
    }
  }
  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100)
  }
}

export function hslToRgb(h, s, l) {
  h /= 360; s /= 100; l /= 100
  let r, g, b
  if (s === 0) {
    r = g = b = l
  } else {
    const hue2rgb = (p, q, t) => {
      if (t < 0) t += 1
      if (t > 1) t -= 1
      if (t < 1 / 6) return p + (q - p) * 6 * t
      if (t < 1 / 2) return q
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6
      return p
    }
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s
    const p = 2 * l - q
    r = hue2rgb(p, q, h + 1 / 3)
    g = hue2rgb(p, q, h)
    b = hue2rgb(p, q, h - 1 / 3)
  }
  return {
    r: Math.round(r * 255),
    g: Math.round(g * 255),
    b: Math.round(b * 255)
  }
}

// MD5 (pure JS)
function md5cycle(x, k) {
  var a = x[0], b = x[1], c = x[2], d = x[3]
  a = ff(a, b, c, d, k[0], 7, -680876936)
  d = ff(d, a, b, c, k[1], 12, -389564586)
  c = ff(c, d, a, b, k[2], 17, 606105819)
  b = ff(b, c, d, a, k[3], 22, -1044525330)
  a = ff(a, b, c, d, k[4], 7, -176418897)
  d = ff(d, a, b, c, k[5], 12, 1200080426)
  c = ff(c, d, a, b, k[6], 17, -1473231341)
  b = ff(b, c, d, a, k[7], 22, -45705983)
  a = ff(a, b, c, d, k[8], 7, 1770035416)
  d = ff(d, a, b, c, k[9], 12, -1958414417)
  c = ff(c, d, a, b, k[10], 17, -42063)
  b = ff(b, c, d, a, k[11], 22, -1990404162)
  a = ff(a, b, c, d, k[12], 7, 1804603682)
  d = ff(d, a, b, c, k[13], 12, -40341101)
  c = ff(c, d, a, b, k[14], 17, -1502002290)
  b = ff(b, c, d, a, k[15], 22, 1236535329)
  a = gg(a, b, c, d, k[1], 5, -165796510)
  d = gg(d, a, b, c, k[6], 9, -1069501632)
  c = gg(c, d, a, b, k[11], 14, 643717713)
  b = gg(b, c, d, a, k[0], 20, -373897302)
  a = gg(a, b, c, d, k[5], 5, -701558691)
  d = gg(d, a, b, c, k[10], 9, 38016083)
  c = gg(c, d, a, b, k[15], 14, -660478335)
  b = gg(b, c, d, a, k[4], 20, -405537848)
  a = gg(a, b, c, d, k[9], 5, 568446438)
  d = gg(d, a, b, c, k[14], 9, -1019803690)
  c = gg(c, d, a, b, k[3], 14, -187363961)
  b = gg(b, c, d, a, k[8], 20, 1163531501)
  a = gg(a, b, c, d, k[13], 5, -1444681467)
  d = gg(d, a, b, c, k[2], 9, -51403784)
  c = gg(c, d, a, b, k[7], 14, 1735328473)
  b = gg(b, c, d, a, k[12], 20, -1926607734)
  a = hh(a, b, c, d, k[5], 4, -378558)
  d = hh(d, a, b, c, k[8], 11, -2022574463)
  c = hh(c, d, a, b, k[11], 16, 1839030562)
  b = hh(b, c, d, a, k[14], 23, -35309556)
  a = hh(a, b, c, d, k[1], 4, -1530992060)
  d = hh(d, a, b, c, k[4], 11, 1272893353)
  c = hh(c, d, a, b, k[7], 16, -155497632)
  b = hh(b, c, d, a, k[10], 23, -1094730640)
  a = hh(a, b, c, d, k[13], 4, 681279174)
  d = hh(d, a, b, c, k[0], 11, -358537222)
  c = hh(c, d, a, b, k[3], 16, -722521979)
  b = hh(b, c, d, a, k[6], 23, 76029189)
  a = hh(a, b, c, d, k[9], 4, -640364487)
  d = hh(d, a, b, c, k[12], 11, -421815835)
  c = hh(c, d, a, b, k[15], 16, 530742520)
  b = hh(b, c, d, a, k[2], 23, -995338651)
  a = ii(a, b, c, d, k[0], 6, -198630844)
  d = ii(d, a, b, c, k[7], 10, 1126891415)
  c = ii(c, d, a, b, k[14], 15, -1416354905)
  b = ii(b, c, d, a, k[5], 21, -57434055)
  a = ii(a, b, c, d, k[12], 6, 1700485571)
  d = ii(d, a, b, c, k[3], 10, -1894986606)
  c = ii(c, d, a, b, k[10], 15, -1051523)
  b = ii(b, c, d, a, k[1], 21, -2054922799)
  a = ii(a, b, c, d, k[8], 6, 1873313359)
  d = ii(d, a, b, c, k[15], 10, -30611744)
  c = ii(c, d, a, b, k[6], 15, -1560198380)
  b = ii(b, c, d, a, k[13], 21, 1309151649)
  a = ii(a, b, c, d, k[4], 6, -145523070)
  d = ii(d, a, b, c, k[11], 10, -1120210379)
  c = ii(c, d, a, b, k[2], 15, 718787259)
  b = ii(b, c, d, a, k[9], 21, -343485551)
  x[0] = add32(a, x[0]); x[1] = add32(b, x[1]); x[2] = add32(c, x[2]); x[3] = add32(d, x[3])
}
function cmn(q, a, b, x, s, t) { return add32(bit_rol(add32(add32(a, q), add32(x, t)), s), b) }
function ff(a, b, c, d, x, s, t) { return cmn((b & c) | ((~b) & d), a, b, x, s, t) }
function gg(a, b, c, d, x, s, t) { return cmn((b & d) | (c & (~d)), a, b, x, s, t) }
function hh(a, b, c, d, x, s, t) { return cmn(b ^ c ^ d, a, b, x, s, t) }
function ii(a, b, c, d, x, s, t) { return cmn(c ^ (b | (~d)), a, b, x, s, t) }
function bit_rol(num, cnt) { return (num << cnt) | (num >>> (32 - cnt)) }
function add32(a, b) { return (a + b) & 0xFFFFFFFF }

export function md5(str) {
  const utf8 = new TextEncoder().encode(str)
  const words = []
  for (let i = 0; i < utf8.length; i += 4) {
    words.push(utf8[i] | (utf8[i + 1] << 8) | (utf8[i + 2] << 16) | (utf8[i + 3] << 24))
  }
  const origLen = words.length * 4
  words.push(0x80)
  while ((words.length * 4) % 64 !== 56) words.push(0)
  words.push(origLen * 8 & 0xFFFFFFFF, Math.floor(origLen / 0x20000000))
  const x = [1732584193, -271733879, -1732584194, 271733878]
  for (let i = 0; i < words.length; i += 16) {
    md5cycle(x, words.slice(i, i + 16))
  }
  return [...x].map(w => {
    const h = (w & 0xFF).toString(16).padStart(2, '0') +
              ((w >> 8) & 0xFF).toString(16).padStart(2, '0') +
              ((w >> 16) & 0xFF).toString(16).padStart(2, '0') +
              ((w >> 24) & 0xFF).toString(16).padStart(2, '0')
    return h
  }).join('')
}

export async function shaHash(str, algorithm = 'SHA-256') {
  const encoder = new TextEncoder()
  const data = encoder.encode(str)
  const hashBuffer = await crypto.subtle.digest(algorithm, data)
  return Array.from(new Uint8Array(hashBuffer)).map(b => b.toString(16).padStart(2, '0')).join('')
}

// JSON Schema validator
export function validateSchema(schemaStr, dataStr) {
  let schema, data
  try { schema = JSON.parse(schemaStr) } catch (e) { return { valid: false, errors: ['Schema 格式错误: ' + e.message] } }
  try { data = JSON.parse(dataStr) } catch (e) { return { valid: false, errors: ['数据格式错误: ' + e.message] } }
  const errors = []
  validateNode(schema, data, '$', errors)
  return { valid: errors.length === 0, errors }
}

function validateNode(schema, data, path, errors) {
  if (schema.type === 'object' && typeof schema.properties === 'object') {
    if (typeof data !== 'object' || data === null || Array.isArray(data)) {
      errors.push(`${path}: 期望 object 类型，实际为 ${typeof data}`)
      return
    }
    for (const key of Object.keys(schema.properties)) {
      const subSchema = schema.properties[key]
      const subPath = path + '.' + key
      if (!(key in data)) {
        if (schema.required && schema.required.includes(key)) {
          errors.push(`${subPath}: 缺少必填字段`)
        }
        continue
      }
      validateNode(subSchema, data[key], subPath, errors)
    }
    if (schema.additionalProperties === false) {
      for (const key of Object.keys(data)) {
        if (!(key in schema.properties)) {
          errors.push(`${path}.${key}: 不允许额外字段`)
        }
      }
    }
    return
  }
  if (schema.type === 'array') {
    if (!Array.isArray(data)) {
      errors.push(`${path}: 期望 array 类型，实际为 ${typeof data}`)
      return
    }
    if (schema.items) {
      for (let i = 0; i < data.length; i++) {
        validateNode(schema.items, data[i], path + '[' + i + ']', errors)
      }
    }
    return
  }
  if (schema.type) {
    const actualType = Array.isArray(data) ? 'array' : typeof data
    if (schema.type !== actualType) {
      errors.push(`${path}: 期望 ${schema.type} 类型，实际为 ${actualType}`)
    }
  }
  if (schema.enum && !schema.enum.includes(data)) {
    errors.push(`${path}: 值不在允许列表中 [${schema.enum.join(', ')}]`)
  }
  if (schema.type === 'string' && typeof data === 'string') {
    if (schema.minLength != null && data.length < schema.minLength)
      errors.push(`${path}: 字符串长度不能少于 ${schema.minLength}`)
    if (schema.maxLength != null && data.length > schema.maxLength)
      errors.push(`${path}: 字符串长度不能超过 ${schema.maxLength}`)
    if (schema.pattern) {
      try {
        if (!new RegExp(schema.pattern).test(data))
          errors.push(`${path}: 不匹配正则 ${schema.pattern}`)
      } catch (e) { errors.push(`${path}: 正则语法错误: ${schema.pattern}`) }
    }
  }
  if ((schema.type === 'number' || schema.type === 'integer') && typeof data === 'number') {
    if (schema.minimum != null && data < schema.minimum)
      errors.push(`${path}: 值不能小于 ${schema.minimum}`)
    if (schema.maximum != null && data > schema.maximum)
      errors.push(`${path}: 值不能大于 ${schema.maximum}`)
  }
}

// Unit conversion
export function pxToRem(px, baseSize = 16) { return (px / baseSize).toFixed(4) }
export function pxToEm(px, baseSize = 16) { return (px / baseSize).toFixed(4) }
export function remToPx(rem, baseSize = 16) { return (rem * baseSize).toFixed(2) }
export function emToPx(em, baseSize = 16) { return (em * baseSize).toFixed(2) }

// Text processing
export function textUpperCase(str) { return str.toUpperCase() }
export function textLowerCase(str) { return str.toLowerCase() }
export function textCapitalize(str) { return str.replace(/\b\w/g, c => c.toUpperCase()) }
export function textTrim(str) { return str.trim() }
export function textRemoveExtraSpaces(str) { return str.replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim() }
export function textRemoveAllSpaces(str) { return str.replace(/\s/g, '') }
export function textSortLines(str, desc = false) {
  const lines = str.split('\n').filter(l => l.trim() !== '')
  lines.sort()
  if (desc) lines.reverse()
  return lines.join('\n')
}
export function textDedupLines(str) {
  const seen = new Set()
  return str.split('\n').filter(l => { if (seen.has(l)) return false; seen.add(l); return true }).join('\n')
}
export function textReverse(str) { return str.split('').reverse().join('') }
export function textCount(str) {
  return { chars: str.length, charsNoSpaces: str.replace(/\s/g, '').length, words: str.trim() ? str.trim().split(/\s+/).length : 0, lines: str ? str.split('\n').length : 0 }
}
