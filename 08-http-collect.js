// References: https://nodejs.org/api/http.html and https://nodejs.org/api/stream.html
const http = require('http');
http.get(process.argv[2], response => {
  response.setEncoding('utf8');
  let body = '';
  // Accumulate each chunk instead of printing it immediately.
  response.on('data', chunk => { body += chunk; });
  // The end event means that the complete response has been received.
  response.on('end', () => {
    console.log(body.length);
    console.log(body);
  });
  response.on('error', err => console.error(err));
}).on('error', err => console.error(err));
