export default function handler(req, res) {
  const clientId = process.env.GITHUB_OAUTH_CLIENT_ID
  if (!clientId) {
    res.status(500).send("GITHUB_OAUTH_CLIENT_ID not configured")
    return
  }

  const protocol = req.headers["x-forwarded-proto"] || "https"
  const host = req.headers.host
  const redirectUri = `${protocol}://${host}/api/callback`

  const url = new URL("https://github.com/login/oauth/authorize")
  url.searchParams.set("client_id", clientId)
  url.searchParams.set("scope", "repo")
  url.searchParams.set("redirect_uri", redirectUri)

  res.redirect(url.toString())
}
