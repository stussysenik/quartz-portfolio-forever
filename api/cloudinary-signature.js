import crypto from 'crypto'

export default function handler(req, res) {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME
  const apiKey = process.env.CLOUDINARY_API_KEY
  const apiSecret = process.env.CLOUDINARY_API_SECRET

  if (!cloudName || !apiKey || !apiSecret) {
    res.status(500).json({
      error: 'Cloudinary credentials not configured',
      missing: [
        !cloudName && 'CLOUDINARY_CLOUD_NAME',
        !apiKey && 'CLOUDINARY_API_KEY',
        !apiSecret && 'CLOUDINARY_API_SECRET',
      ].filter(Boolean),
    })
    return
  }

  const timestamp = Math.floor(Date.now() / 1000)
  const paramsToSign = { timestamp: String(timestamp) }
  const sortedParams = Object.keys(paramsToSign)
    .sort()
    .map((k) => `${k}=${paramsToSign[k]}`)
    .join('&')

  const signature = crypto
    .createHash('sha1')
    .update(sortedParams + apiSecret)
    .digest('hex')

  res.status(200).json({
    cloudName,
    apiKey,
    timestamp,
    signature,
  })
}
