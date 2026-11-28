// References: https://nodejs.org/api/http.html and https://nodejs.org/api/stream.html
const http = require('http');
// Send a GET request to the URL provided by the workshop.
http.get(process.argv[2], response => {
  // The response is a readable stream; UTF-8 gives us strings.
  response.setEncoding('utf8');
  // The data event can occur multiple times as chunks arrive.
  response.on('data', chunk => console.log(chunk));
  response.on('error', err => console.error(err));
}).on('error', err => console.error(err));
