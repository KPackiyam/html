const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello from the server!\n');
});

server.listen(8000, () => {
  console.log('Server running at http://localhost:3000/');
});
