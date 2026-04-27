import test from "node:test"
import assert from "node:assert/strict"
import {
  buildCloudinaryMediaLibrary,
  isLocalDevelopmentHost,
  resolveCmsEnvironment,
} from "../../quartz/static/admin/config.shared.js"

test("treats loopback and private hosts as local CMS environments", () => {
  assert.equal(
    isLocalDevelopmentHost("localhost", "http:", "quartz-portfolio-forever.vercel.app"),
    true,
  )
  assert.equal(
    isLocalDevelopmentHost("127.0.0.1", "http:", "quartz-portfolio-forever.vercel.app"),
    true,
  )
  assert.equal(
    isLocalDevelopmentHost("0.0.0.0", "http:", "quartz-portfolio-forever.vercel.app"),
    true,
  )
  assert.equal(isLocalDevelopmentHost("::1", "http:", "quartz-portfolio-forever.vercel.app"), true)
  assert.equal(
    isLocalDevelopmentHost("192.168.1.40", "http:", "quartz-portfolio-forever.vercel.app"),
    true,
  )
})

test("keeps the canonical deployed host in GitHub-backed mode", () => {
  const environment = resolveCmsEnvironment(
    {
      hostname: "quartz-portfolio-forever.vercel.app",
      origin: "https://quartz-portfolio-forever.vercel.app",
      port: "",
      protocol: "https:",
    },
    "https://quartz-portfolio-forever.vercel.app",
  )

  assert.equal(environment.isLocalDevelopment, false)
  assert.equal(environment.siteUrl, "https://quartz-portfolio-forever.vercel.app")
  assert.equal(environment.cmsProxyUrl, "https://quartz-portfolio-forever.vercel.app/api/v1")
})

test("uses the local proxy for 0.0.0.0 access", () => {
  const environment = resolveCmsEnvironment(
    {
      hostname: "0.0.0.0",
      origin: "http://0.0.0.0:8080",
      port: "8080",
      protocol: "http:",
    },
    "https://quartz-portfolio-forever.vercel.app",
  )

  assert.equal(environment.isLocalDevelopment, true)
  assert.equal(environment.siteUrl, "http://0.0.0.0:8080")
  assert.equal(environment.cmsProxyUrl, "http://0.0.0.0:8081/api/v1")
})

test("only builds a Cloudinary media library when the deployment is configured", () => {
  assert.equal(
    buildCloudinaryMediaLibrary({ enabled: false, missing: ["CLOUDINARY_CLOUD_NAME"] }),
    null,
  )

  assert.deepEqual(
    buildCloudinaryMediaLibrary({ enabled: true, cloudName: "demo", apiKey: "abc123" }),
    {
      name: "cloudinary",
      output_filename_only: false,
      config: {
        cloud_name: "demo",
        api_key: "abc123",
        use_transformations: true,
        default_transformations: [[{ quality: "auto", fetch_format: "auto" }]],
      },
    },
  )
})
