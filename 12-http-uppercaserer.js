// References: https://nodejs.org/api/http.html and https://nodejs.org/api/stream.html
const http = require('http');
const { Transform } = require('stream');
const server = http.createServer((request, response) => {
  // Only POST requests are supported by this exercise.
  if (request.method !== 'POST') {
    response.statusCode = 405;
    return response.end('POST required');
  }
  // Decode UTF-8 before transforming to handle split multibyte characters.
  request.setEncoding('utf8');
  // A Transform stream receives data and produces modified data.
  const uppercase = new Transform({
    decodeStrings: false,
    transform(chunk, encoding, callback) {
      // Pass the uppercase result to the stream callback.
      callback(null, chunk.toString().toUpperCase());
    }
  });
  // Connect the incoming body to the transform and the outgoing response.
  request.pipe(uppercase).pipe(response);
});
server.listen(Number(process.argv[2]));
