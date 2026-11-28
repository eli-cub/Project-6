// Reference: https://nodejs.org/api/modules.html
// A relative require imports the function from our own module.
const filterFiles = require('./06-module.js');
filterFiles(process.argv[2], process.argv[3], (err, files) => {
  if (err) return console.error(err);
  // Keep printing in the main program rather than the reusable module.
  for (const file of files) console.log(file);
});
