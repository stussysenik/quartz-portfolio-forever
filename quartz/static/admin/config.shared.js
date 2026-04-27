function normalizeHostname(hostname) {
  return String(hostname || '')
    .trim()
    .replace(/^\[|\]$/g, '')
    .toLowerCase()
}

function isPrivateIpv4Address(hostname) {
  return /^(10|192\.168|172\.(1[6-9]|2\d|3[0-1]))(?:\.\d{1,3}){2}$/i.test(hostname)
}

function isLoopbackHost(hostname) {
  return /^(localhost|0\.0\.0\.0|127(?:\.\d{1,3}){3}|::1)$/i.test(hostname)
}

export function isLocalDevelopmentHost(hostname, protocol, canonicalHost) {
  const normalizedHost = normalizeHostname(hostname)
  const normalizedCanonicalHost = normalizeHostname(canonicalHost)

  if (!normalizedHost || normalizedHost === normalizedCanonicalHost) {
    return false
  }

  return (
    isLoopbackHost(normalizedHost) ||
    isPrivateIpv4Address(normalizedHost) ||
    normalizedHost.endsWith('.local') ||
    (protocol === 'http:' && !normalizedHost.includes('.'))
  )
}

export function resolveCmsEnvironment(locationLike, canonicalSiteUrl) {
  const canonicalUrl = new URL(canonicalSiteUrl)
  const hostname = normalizeHostname(locationLike?.hostname)
  const protocol = String(locationLike?.protocol || canonicalUrl.protocol)
  const isLocalDevelopment = isLocalDevelopmentHost(hostname, protocol, canonicalUrl.hostname)
  const origin = String(locationLike?.origin || canonicalSiteUrl)
  const port = Number(locationLike?.port || 0)
  const localProxyPort = Number.isFinite(port) && port > 0 ? port + 1 : 8081

  return {
    isLocalDevelopment,
    siteUrl: isLocalDevelopment ? origin : canonicalSiteUrl,
    cmsProxyUrl: isLocalDevelopment
      ? `${protocol}//${hostname}:${localProxyPort}/api/v1`
      : `${canonicalSiteUrl}/api/v1`,
  }
}

export function buildCloudinaryMediaLibrary(data) {
  if (!data || data.enabled === false || !data.cloudName || !data.apiKey) {
    return null
  }

  return {
    name: 'cloudinary',
    output_filename_only: false,
    config: {
      cloud_name: data.cloudName,
      api_key: data.apiKey,
      use_transformations: true,
      default_transformations: [[{ quality: 'auto', fetch_format: 'auto' }]],
    },
  }
}
