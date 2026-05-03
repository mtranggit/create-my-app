import http from "http";

const server = http.createServer((_, res) => {
  res.writeHead(200);
  res.end("API is running");
});

server.listen(3001, () => {
  console.log("API running on http://localhost:3001");
});
