// Reference: https://nodejs.org/api/fs.html
const fs = require('fs');
// readFileSync blocks until the file is read; utf8 returns a string.
const contents = fs.readFileSync(process.argv[2], 'utf8');
// Splitting on newlines returns one more element than the newline count.
console.log(contents.split('\n').length - 1);
