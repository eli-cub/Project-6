// References: https://nodejs.org/api/fs.html and https://nodejs.org/api/path.html
const fs = require('fs');
const path = require('path');
const directory = process.argv[2];
const extension = '.' + process.argv[3];
// readdir asynchronously returns a list of file names.
fs.readdir(directory, (err, files) => {
  if (err) return console.error(err);
  // extname includes the leading dot, so compare the full extension.
  for (const file of files) {
    if (path.extname(file) === extension) console.log(file);
  }
});
