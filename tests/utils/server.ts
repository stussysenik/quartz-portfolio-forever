import { type ChildProcess, spawn } from 'child_process'
import http from 'http'

export class LocalServer {
  private process: ChildProcess | null = null
  private port: number = 8080
  private baseUrl: string = ''

  constructor(port = 8080) {
    this.port = port
    this.baseUrl = `http://localhost:${port}`
  }

  get url(): string {
    return this.baseUrl
  }

  async start(): Promise<void> {
    return new Promise((resolve, reject) => {
      this.process = spawn('npm', ['run', 'dev'], {
        cwd: process.cwd(),
        stdio: 'pipe',
        env: { ...process.env, PORT: String(this.port) },
      })

      let output = ''
      this.process.stdout?.on('data', (data) => {
        output += data.toString()
        if (output.includes('port') || output.includes('8080') || output.includes('started')) {
          setTimeout(resolve, 1500)
        }
      })

      this.process.stderr?.on('data', (data) => {
        const str = data.toString()
        if (str.includes('EADDRINUSE')) {
          reject(new Error(`Port ${this.port} is already in use`))
        }
      })

      setTimeout(() => resolve(), 5000)
    })
  }

  async stop(): Promise<void> {
    if (this.process) {
      this.process.kill('SIGTERM')
      await new Promise((resolve) => setTimeout(resolve, 1000))
      if (!this.process.killed) {
        this.process.kill('SIGKILL')
      }
    }
  }

  async isReady(): Promise<boolean> {
    return new Promise((resolve) => {
      const req = http.get(`${this.baseUrl}/`, (res) => {
        resolve(res.statusCode === 200)
      })
      req.on('error', () => resolve(false))
      req.setTimeout(2000, () => {
        req.destroy()
        resolve(false)
      })
    })
  }
}

export function buildSite(): Promise<void> {
  return new Promise((resolve, reject) => {
    const proc = spawn('npm', ['run', 'build'], {
      cwd: process.cwd(),
      stdio: 'pipe',
    })

    let output = ''
    proc.stdout?.on('data', (data) => {
      output += data.toString()
    })

    proc.stderr?.on('data', (data) => {
      output += data.toString()
    })

    proc.on('close', (code) => {
      if (code === 0) {
        resolve()
      } else {
        reject(new Error(`Build failed with code ${code}:\n${output}`))
      }
    })
  })
}
