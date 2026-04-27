import assert from 'node:assert'
import http from 'node:http'
import test from 'node:test'

import { findAvailablePort, listenOnAvailablePort } from './serve.js'

test('falls back when the preferred port is already in use', async () => {
  const blocker = http.createServer()
  await new Promise((resolve) => blocker.listen(0, resolve))
  const blockerAddress = blocker.address()

  assert(blockerAddress && typeof blockerAddress === 'object')

  const server = http.createServer()

  try {
    const actualPort = await listenOnAvailablePort(server, blockerAddress.port, 5)
    assert.notStrictEqual(actualPort, blockerAddress.port)

    const actualAddress = server.address()
    assert(actualAddress && typeof actualAddress === 'object')
    assert.strictEqual(actualAddress.port, actualPort)
  } finally {
    await Promise.all([
      new Promise((resolve, reject) =>
        blocker.close((error) => (error ? reject(error) : resolve())),
      ),
      new Promise((resolve, reject) =>
        server.close((error) => (error ? reject(error) : resolve())),
      ),
    ])
  }
})

test('throws when no candidate port is available within the retry window', async () => {
  const blocker = http.createServer()
  await new Promise((resolve) => blocker.listen(0, resolve))
  const blockerAddress = blocker.address()

  assert(blockerAddress && typeof blockerAddress === 'object')

  const server = http.createServer()

  try {
    await assert.rejects(
      () => listenOnAvailablePort(server, blockerAddress.port, 1),
      /No available port found/,
    )
  } finally {
    await new Promise((resolve, reject) =>
      blocker.close((error) => (error ? reject(error) : resolve())),
    )
  }
})

test('finds an open port before the server is started', async () => {
  const blocker = http.createServer()
  await new Promise((resolve) => blocker.listen(0, resolve))
  const blockerAddress = blocker.address()

  assert(blockerAddress && typeof blockerAddress === 'object')

  try {
    const availablePort = await findAvailablePort(blockerAddress.port, 5)
    assert.notStrictEqual(availablePort, blockerAddress.port)
  } finally {
    await new Promise((resolve, reject) =>
      blocker.close((error) => (error ? reject(error) : resolve())),
    )
  }
})
