// Reference: https://nodejs.org/api/fs.html
const fs = require('fs');
// readFile allows other work to continue while the file is being read.
fs.readFile(process.argv[2], 'utf8', (err, contents) => {
  // Node callbacks conventionally receive an error first, then the result.
  if (err) return console.error(err);
  // The callback runs when the file is ready.
  console.log(contents.split('\n').length - 1);
});
