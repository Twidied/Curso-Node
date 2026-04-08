const http = require('node:http');
const { findAvailablePort } = require('./free-port');

const desiredPort = process.env.port ?? 3000;

const server = http.createServer((req, res) => {
  console.log('Request received');
  res.end('hola mundo')
})


findAvailablePort(desiredPort).then(port => {
    server.listen(port, () => {
        console.log('Server listening on port http://localhost:${port}')
    })
})