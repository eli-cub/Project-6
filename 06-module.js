// References: https://nodejs.org/api/modules.html and https://nodejs.org/api/fs.html
const fs = require('fs');
const path = require('path');
// Export a reusable function that receives a directory, extension and callback.
module.exports = function (directory, extension, callback) {
  fs.readdir(directory, (err, files) => {
    // Return on error to prevent calling the callback twice.
    if (err) return callback(err);
    // filter returns a new array of names matching the extension.
    const matches = files.filter(file => path.extname(file) === '.' + extension);
    // A null error argument indicates success.
    callback(null, matches);
  });
};
