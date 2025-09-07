// console.log("Server building");

import http from "http";

const server = http.createServer((req, res) => {
  res.end("welcome to Node.js");
});
const port = 5000;
server.listen(port, () => {
  console.log(`Server is Running on http://localhost:${port}`);
});
