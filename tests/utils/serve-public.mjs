import http from "http"
import handler from "serve-handler"

const port = Number(process.env.PORT || 8080)

const server = http.createServer((request, response) => {
  return handler(request, response, {
    public: "public",
    cleanUrls: false,
  })
})

server.listen(port, "127.0.0.1", () => {
  console.log(`Static test server listening on http://127.0.0.1:${port}`)
})
