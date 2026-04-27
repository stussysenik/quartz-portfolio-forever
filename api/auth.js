export default function handler(req, res) {
  const clientId = process.env.GITHUB_OAUTH_CLIENT_ID
  if (!clientId) {
    res.status(500).send('GITHUB_OAUTH_CLIENT_ID not configured')
    return
  }

  const protocol = req.headers['x-forwarded-proto'] || 'https'
  const host = req.headers.host
  const requestOrigin = `${protocol}://${host}`
  const isLocalRequest = /^(localhost|127\.0\.0\.1)(:\d+)?$/i.test(host || '')
  const siteUrl = process.env.CMS_SITE_URL || 'https://quartz-portfolio-forever.vercel.app'
  const redirectUri =
    process.env.GITHUB_OAUTH_CALLBACK_URL ||
    `${isLocalRequest ? requestOrigin : siteUrl}/api/callback`

  const url = new URL('https://github.com/login/oauth/authorize')
  url.searchParams.set('client_id', clientId)
  url.searchParams.set('scope', 'repo')
  url.searchParams.set('redirect_uri', redirectUri)

  res.redirect(url.toString())
}
