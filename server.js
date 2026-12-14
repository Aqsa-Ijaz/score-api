const http = require('node:http');
const calculateScore = require('./index.js');

function sendJson(response, status, data) {
  response.writeHead(status, { 'Content-Type': 'application/json' });
  response.end(JSON.stringify(data));
}

const server = http.createServer(async (request, response) => {
  if (request.method === 'GET' && request.url === '/health') {
    return sendJson(response, 200, { status: 'ok' });
  }

  if (request.method === 'POST' && request.url === '/results') {
    try {
      let body = '';
      for await (const chunk of request) {
        body += chunk;
      }

      const { passed, total } = JSON.parse(body);
      const percentage = calculateScore(passed, total);
      return sendJson(response, 200, { percentage });
    } catch (error) {
      const message = error instanceof RangeError
        ? error.message
        : 'Send a JSON object with passed and total.';
      return sendJson(response, 400, { error: message });
    }
  }

  sendJson(response, 404, { error: 'Route not found.' });
});

server.listen(3000, process.env.HOST || '127.0.0.1', () => {
  console.log('Score API running at http://127.0.0.1:3000');
});