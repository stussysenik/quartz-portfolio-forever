export default async function handler(req, res) {
  const { code } = req.query
  const clientId = process.env.GITHUB_OAUTH_CLIENT_ID
  const clientSecret = process.env.GITHUB_OAUTH_CLIENT_SECRET

  if (!clientId || !clientSecret) {
    res
      .status(500)
      .send(
        'OAuth credentials not configured. Add GITHUB_OAUTH_CLIENT_ID and GITHUB_OAUTH_CLIENT_SECRET to Vercel environment variables.',
      )
    return
  }

  if (!code) {
    res.status(400).send('Missing authorization code from GitHub.')
    return
  }

  const tokenRes = await fetch('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      client_id: clientId,
      client_secret: clientSecret,
      code,
    }),
  })

  const data = await tokenRes.json()

  if (data.error) {
    res.status(400).send(`GitHub OAuth error: ${data.error_description || data.error}`)
    return
  }

  const token = data.access_token

  res.setHeader('Content-Type', 'text/html')
  res.send(`<!DOCTYPE html>
<html>
<head><title>Auth Success</title></head>
<body>
<script>
(function() {
  function receiveMessage(e) {
    if (e.data !== "authorizing:github") return;
    window.opener.postMessage(
      'authorization:github:success:{"token":"${token}","provider":"github"}',
      e.origin
    );
  }
  window.addEventListener("message", receiveMessage, false);
  if (window.opener) {
    window.opener.postMessage("authorizing:github", "*");
  }
})();
</script>
<p>Authenticating with Decap CMS… you can close this window.</p>
</body>
</html>`)
}
