#!/usr/bin/env node
/**
 * Stand-in for the member platform's Supabase REST API, for local and CI builds.
 *
 * Serves the two tables the website reads at build time (src/lib/memberData.ts):
 *   GET /rest/v1/cms_departments
 *   GET /rest/v1/public_members
 * with a few fake rows. Profile pictures are generated PNGs served over HTTPS on
 * PORT + 1 (the website only downloads https:// picture URLs). The self-signed
 * certificate is created with `openssl` in MOCK_SUPABASE_TLS_DIR (default
 * $TMPDIR/mock-supabase-tls); trust it in the build with NODE_EXTRA_CA_CERTS.
 * Without openssl the members have no pictures. CI builds against it
 * (.github/workflows/ci.yml); it is also handy for local builds without the real
 * database.
 *
 * Usage:
 *   pnpm mock:supabase &                        # PORT defaults to 54321
 *   SUPABASE_URL=http://127.0.0.1:54321 SUPABASE_ANON_KEY=mock \
 *   NODE_EXTRA_CA_CERTS=/tmp/mock-supabase-tls/cert.pem pnpm build
 */
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import http from 'node:http'
import https from 'node:https'
import os from 'node:os'
import path from 'node:path'
import zlib from 'node:zlib'

const PORT = Number(process.env.PORT ?? 54321)
const TLS_PORT = PORT + 1
const TLS_DIR = process.env.MOCK_SUPABASE_TLS_DIR ?? path.join(os.tmpdir(), 'mock-supabase-tls')

const departments = [
  { name: 'Community', short_name: 'Community', description: 'Former department, not shown on the site.' },
  { name: 'External Relations', short_name: 'ER', description: null },
  { name: 'Industry', short_name: 'Industry', description: 'Organizes web3 projects with industry partners.' },
  { name: 'IT & Development', short_name: 'IT & Dev', description: null },
  { name: 'Legal & Finance', short_name: 'L&F', description: 'Legal, financial and administrative matters.' },
  { name: 'Marketing', short_name: 'Marketing', description: 'Campaigns, branding and content.' },
  { name: 'President', short_name: null, description: null },
  { name: 'Research', short_name: 'Research', description: null },
  { name: 'Web3 Talents', short_name: 'W3T', description: 'Blockchain Fundamentals and community programs.' },
].map((row) => ({ ...row, published: true }))

const people = [
  ['Ada Lovelace', 'board', 'President', 'President', 'ada-lovelace', 'ada', null, null],
  ['Alan Turing', 'board', 'Vice President', 'IT & Development', 'alan-turing', 'aturing', '@alan', null],
  ['Grace Hopper', 'board', null, 'Marketing', 'https://www.linkedin.com/in/grace-hopper', null, null, 'grace.h'],
  ['Barbara Liskov', 'core', null, 'Research', null, 'liskov', null, null],
  ['Edsger Dijkstra', 'core', null, 'Industry', 'www.linkedin.com/in/dijkstra', null, null, null],
  ['Frances Allen', 'core', null, 'External Relations', null, null, null, null],
  ['Donald Knuth', 'core', null, 'Web3 Talents', null, 'knuth', null, null],
  ['Radia Perlman', 'core', null, 'Legal & Finance', 'https://www.linkedin.com/feed/', null, null, null],
  ['Ken Thompson', 'advisor', null, 'IT & Development', 'ken', null, null, null],
  ['Margaret Hamilton', 'alumni', null, 'Marketing', null, null, 'mhamilton', null],
  ['Tim Berners-Lee', 'honorary', null, null, null, null, null, null],
]

const tlsReady = (() => {
  try {
    fs.mkdirSync(TLS_DIR, { recursive: true })
    const cert = path.join(TLS_DIR, 'cert.pem')
    const key = path.join(TLS_DIR, 'key.pem')
    if (!fs.existsSync(cert) || !fs.existsSync(key)) {
      execFileSync(
        'openssl',
        [
          'req',
          '-x509',
          '-newkey',
          'rsa:2048',
          '-nodes',
          '-days',
          '3650',
          '-subj',
          '/CN=localhost',
          '-addext',
          'subjectAltName=DNS:localhost,IP:127.0.0.1',
          '-keyout',
          key,
          '-out',
          cert,
        ],
        { stdio: 'ignore' },
      )
    }
    return { cert: fs.readFileSync(cert), key: fs.readFileSync(key), certPath: cert }
  } catch {
    return null
  }
})()

const members = people.map(([name, group, title, department, linkedin, github, twitter, instagram], index) => {
  const id = index + 1
  // Every second member has a picture, so both card variants are covered.
  const picture_url =
    tlsReady && id % 2 === 1 ? `https://localhost:${TLS_PORT}/storage/v1/object/public/members/${id}.png` : null
  return { id, name, group, title, department, picture_url, linkedin, github, twitter, instagram }
})

/** Solid-colour PNG with a lighter diagonal band; deterministic per id. */
const png = (id, size = 96) => {
  const hue = (id * 47) % 360
  const [r, g, b] = hslToRgb(hue / 360, 0.45, 0.45)
  const raw = Buffer.alloc((size * 3 + 1) * size)
  for (let y = 0; y < size; y++) {
    raw[y * (size * 3 + 1)] = 0
    for (let x = 0; x < size; x++) {
      const band = Math.abs(x - y) < size / 8 ? 60 : 0
      const o = y * (size * 3 + 1) + 1 + x * 3
      raw[o] = Math.min(255, r + band)
      raw[o + 1] = Math.min(255, g + band)
      raw[o + 2] = Math.min(255, b + band)
    }
  }
  const chunk = (type, data) => {
    const len = Buffer.alloc(4)
    len.writeUInt32BE(data.length)
    const td = Buffer.concat([Buffer.from(type), data])
    const crc = Buffer.alloc(4)
    crc.writeUInt32BE(zlib.crc32(td))
    return Buffer.concat([len, td, crc])
  }
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(size, 0)
  ihdr.writeUInt32BE(size, 4)
  ihdr[8] = 8 // bit depth
  ihdr[9] = 2 // RGB
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', zlib.deflateSync(raw)),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

function hslToRgb(h, s, l) {
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s
  const p = 2 * l - q
  const f = (t) => {
    if (t < 0) t += 1
    if (t > 1) t -= 1
    if (t < 1 / 6) return p + (q - p) * 6 * t
    if (t < 1 / 2) return q
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6
    return p
  }
  return [f(h + 1 / 3), f(h), f(h - 1 / 3)].map((v) => Math.round(v * 255))
}

/** The PostgREST filters the website uses: eq, neq, in, select, order, limit, offset. */
const query = (rows, params) => {
  let result = rows
  for (const [key, value] of params) {
    if (['select', 'order', 'limit', 'offset'].includes(key)) continue
    const [op, ...rest] = value.split('.')
    const arg = rest.join('.')
    if (op === 'eq') result = result.filter((row) => String(row[key]) === arg)
    else if (op === 'neq') result = result.filter((row) => String(row[key]) !== arg)
    else if (op === 'in') {
      const list = arg.replace(/^\(|\)$/g, '').split(',')
      result = result.filter((row) => list.includes(String(row[key])))
    }
  }
  const order = params.get('order')
  if (order) {
    const [column, dir] = order.split('.')
    result = [...result].sort((a, b) => String(a[column]).localeCompare(String(b[column])) * (dir === 'desc' ? -1 : 1))
  }
  const offset = Number(params.get('offset') ?? 0)
  const limit = params.has('limit') ? Number(params.get('limit')) : result.length
  result = result.slice(offset, offset + limit)
  const select = params.get('select')
  if (select && select !== '*') {
    const columns = select.split(',')
    result = result.map((row) => Object.fromEntries(columns.map((column) => [column, row[column] ?? null])))
  }
  return result
}

const tables = { cms_departments: departments, public_members: members }

http
  .createServer((req, res) => {
    const url = new URL(req.url ?? '/', `http://localhost:${PORT}`)
    const table = url.pathname.match(/^\/rest\/v1\/(\w+)$/)?.[1]
    if (!table || !(table in tables)) {
      res.writeHead(404).end()
      return
    }
    if (!req.headers.apikey) {
      res.writeHead(401).end()
      return
    }
    res.writeHead(200, { 'content-type': 'application/json' })
    res.end(JSON.stringify(query(tables[table], url.searchParams)))
  })
  .listen(PORT, '127.0.0.1', () => console.log(`mock supabase REST on http://127.0.0.1:${PORT}`))

if (tlsReady) {
  https
    .createServer({ cert: tlsReady.cert, key: tlsReady.key }, (req, res) => {
      const id = Number(req.url?.match(/\/members\/(\d+)\.png$/)?.[1])
      if (!id) {
        res.writeHead(404).end()
        return
      }
      res.writeHead(200, { 'content-type': 'image/png' })
      res.end(png(id))
    })
    .listen(TLS_PORT, '127.0.0.1', () =>
      console.log(`mock supabase storage on https://localhost:${TLS_PORT} (cert: ${tlsReady.certPath})`),
    )
} else {
  console.log('openssl not available: members have no profile pictures')
}
