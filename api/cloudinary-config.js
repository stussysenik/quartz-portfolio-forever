export default function handler(req, res) {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME
  const apiKey = process.env.CLOUDINARY_API_KEY

  if (!cloudName || !apiKey) {
    res.status(500).json({
      error: "Cloudinary not configured",
      missing: [
        !cloudName && "CLOUDINARY_CLOUD_NAME",
        !apiKey && "CLOUDINARY_API_KEY",
      ].filter(Boolean),
      setup: "Add CLOUDINARY_CLOUD_NAME and CLOUDINARY_API_KEY to Vercel environment variables.",
    })
    return
  }

  res.status(200).json({ cloudName, apiKey })
}
