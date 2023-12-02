const http = require('http');
const Express = require('./express');
// require database connection
const dbConnect = require("./dbConnect");
// Set the port
const PORT = process.env.PORT || 5000;
Express.set('port', PORT);
// execute database connection
dbConnect();

const errorHandler = error => {
    if (error.syscall !== 'listen') {
      throw error;
    }
    const address = server.address();
    const bind = typeof address === 'string' ? 'pipe ' + address : 'port: ' + port;
    switch (error.code) {
      case 'EACCES':
        console.error(bind + ' requires elevated privileges.');
        process.exit(1);
        break;
      case 'EADDRINUSE':
        console.error(bind + ' is already in use.');
        process.exit(1);
        break;
      default:
        throw error;
    }
};

const server = http.createServer(Express);
server.on('error', errorHandler);
server.on('listening', () => {
  const address = server.address();
  const bind = typeof address === 'string' ? 'pipe ' + address : 'port ' + PORT;
  console.log('Listening on ' + bind);
});

// Start the server
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));