// Reference: https://nodejs.org/api/process.html#processargv
// The first two arguments are the Node executable and script path.
let total = 0;
for (let i = 2; i < process.argv.length; i++) {
  // Arguments are strings; convert to numbers before adding.
  total += Number(process.argv[i]);
}
console.log(total);
