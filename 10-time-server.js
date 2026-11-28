// Reference: https://nodejs.org/api/net.html
const net = require('net');
// padStart formats single-digit date and time values with a leading zero.
function twoDigits(number) {
  return String(number).padStart(2, '0');
}
// A TCP server calls this function whenever a client connects.
const server = net.createServer(socket => {
  const now = new Date();
  // Months in JavaScript start at zero, so add one for calendar dates.
  const date = [now.getFullYear(), twoDigits(now.getMonth() + 1),
    twoDigits(now.getDate())].join('-');
  const time = [twoDigits(now.getHours()), twoDigits(now.getMinutes())].join(':');
  // Send the formatted local time and close the connection.
  socket.end(date + ' ' + time + '\n');
});
server.listen(Number(process.argv[2]));
