// References: https://nodejs.org/api/http.html and https://nodejs.org/api/url.html
const http = require('http');
const { URL } = require('url');
const server = http.createServer((request, response) => {
  if (request.method !== 'GET') {
    response.statusCode = 405;
    return response.end();
  }
  // Parse the request path and query string using a base URL.
  const url = new URL(request.url, 'http://localhost');
  const iso = url.searchParams.get('iso');
  const date = new Date(iso);
  let result;
  if (url.pathname !== '/api/parsetime' && url.pathname !== '/api/unixtime') {
    response.statusCode = 404;
    return response.end();
  }
  if (!iso || Number.isNaN(date.getTime())) {
    response.statusCode = 400;
    return response.end();
  }
  if (url.pathname === '/api/parsetime') {
    // Extract hour, minute and second from the date.
    result = { hour: date.getHours(), minute: date.getMinutes(), second: date.getSeconds() };
  } else {
    // getTime returns milliseconds since the Unix epoch.
    result = { unixtime: date.getTime() };
  }
  // Serialize the object to JSON and identify the response content type.
  response.setHeader('Content-Type', 'application/json');
  response.end(JSON.stringify(result));
});
server.listen(Number(process.argv[2]));
