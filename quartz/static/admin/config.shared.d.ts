export declare function isLocalDevelopmentHost(
  hostname: string,
  protocol: string,
  canonicalHost: string,
): boolean

export declare function resolveCmsEnvironment(
  locationLike: {
    hostname?: string
    origin?: string
    port?: string
    protocol?: string
  },
  canonicalSiteUrl: string,
): {
  isLocalDevelopment: boolean
  siteUrl: string
  cmsProxyUrl: string
}

export declare function buildCloudinaryMediaLibrary(
  data: {
    enabled?: boolean
    cloudName?: string
    apiKey?: string
    missing?: string[]
    setup?: string
  } | null,
): {
  name: string
  output_filename_only: boolean
  config: {
    cloud_name: string
    api_key: string
    use_transformations: boolean
    default_transformations: Array<Array<{ quality: string; fetch_format: string }>>
  }
} | null
