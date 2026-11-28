// References: https://nodejs.org/api/http.html and https://nodejs.org/api/fs.html
const http = require('http');
const fs = require('fs');
const filename = process.argv[3];
// Create a fresh readable file stream for each incoming request.
const server = http.createServer((request, response) => {
  const file = fs.createReadStream(filename);
  file.on('error', () => {
    if (!response.headersSent) response.statusCode = 500;
    response.end();
  });
  // pipe forwards data without loading the entire file into memory.
  // It also ends the response when the source stream finishes.
  file.pipe(response);
});
server.listen(Number(process.argv[2]));
