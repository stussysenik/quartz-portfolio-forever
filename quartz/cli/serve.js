import http from 'node:http'

function getBoundPort(server) {
  const address = server.address()
  if (!address || typeof address !== 'object') {
    throw new Error('Server bound without a numeric port')
  }

  return address.port
}

export async function listenOnAvailablePort(server, preferredPort, maxAttempts = 10) {
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const candidatePort = preferredPort + attempt

    try {
      await new Promise((resolve, reject) => {
        const onError = (error) => {
          cleanup()
          reject(error)
        }
        const onListening = () => {
          cleanup()
          resolve()
        }
        const cleanup = () => {
          server.off('error', onError)
          server.off('listening', onListening)
        }

        server.once('error', onError)
        server.once('listening', onListening)
        server.listen(candidatePort)
      })

      return getBoundPort(server)
    } catch (error) {
      if (error?.code !== 'EADDRINUSE') {
        throw error
      }
    }
  }

  throw new Error(`No available port found starting at ${preferredPort}`)
}

async function closeServer(server) {
  if (!server.listening) {
    return
  }

  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()))
  })
}

export async function findAvailablePort(preferredPort, maxAttempts = 10) {
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const candidatePort = preferredPort + attempt
    const server = http.createServer()

    try {
      const availablePort = await listenOnAvailablePort(server, candidatePort, 1)
      await closeServer(server)
      return availablePort
    } catch (error) {
      await closeServer(server)
      if (
        error?.code !== 'EADDRINUSE' &&
        !`${error?.message ?? ''}`.includes('No available port')
      ) {
        throw error
      }
    }
  }

  throw new Error(`No available port found starting at ${preferredPort}`)
}
