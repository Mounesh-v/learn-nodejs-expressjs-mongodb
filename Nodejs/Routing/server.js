import http from "http";

const server = http.createServer((req, res) => {
  //   res.end('<h1>Routing....</h1>');
  //   console.log(req)
  //   console.log(req.url)

  if (req.url === "/node") {
    res.end("Welcome To Home Route");
  } else if (req.url === "/about") {
    res.end("Welcome To About Route");
  } else {
    res.end("Page Not found");
  }
});

const port = 5000;

server.listen(port, () => {
  console.log(`Server is Running on http://localhost:${port}`);
});
