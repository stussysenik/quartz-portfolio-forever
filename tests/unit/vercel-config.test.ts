import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'

test('vercel config serves extensionless routes and keeps the admin rewrite aligned', () => {
  const configPath = path.join(process.cwd(), 'vercel.json')
  const config = JSON.parse(fs.readFileSync(configPath, 'utf8')) as {
    cleanUrls?: boolean
    rewrites?: Array<{ source: string; destination: string }>
  }
  const adminRewriteDestinations = (config.rewrites || [])
    .filter((rewrite) => rewrite.source === '/admin' || rewrite.source === '/admin/')
    .map((rewrite) => rewrite.destination)

  assert.equal(config.cleanUrls, true)
  assert.deepEqual(adminRewriteDestinations, ['/static/admin/index', '/static/admin/index'])
})
