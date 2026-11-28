// References: https://nodejs.org/api/http.html and https://nodejs.org/api/stream.html
const http = require('http');
const urls = process.argv.slice(2, 5);
const results = new Array(urls.length);
let completed = 0;
// Start all requests without waiting for the previous request to finish.
urls.forEach((url, index) => {
  http.get(url, response => {
    response.setEncoding('utf8');
    let body = '';
    response.on('data', chunk => { body += chunk; });
    response.on('end', () => {
      // Store by input position, not arrival order.
      results[index] = body;
      completed++;
      // Only print after all requests finish, preserving the input order.
      if (completed === urls.length) results.forEach(result => console.log(result));
    });
    response.on('error', err => console.error(err));
  }).on('error', err => console.error(err));
});
