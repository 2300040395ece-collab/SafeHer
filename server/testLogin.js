const http = require('http');
const data = JSON.stringify({ email: 'test@example.com', password: 'test1234' });
const options = {
  hostname: 'localhost',
  port: 5000,
  path: '/api/auth/login',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(data),
  },
};

const req = http.request(options, (res) => {
  console.log('STATUS', res.statusCode);
  console.log('HEADERS', res.headers);
  res.setEncoding('utf8');
  res.on('data', (chunk) => process.stdout.write(chunk));
  res.on('end', () => {
    process.exit(0);
  });
});

req.on('error', (err) => {
  console.error('ERROR', err.message);
  process.exit(1);
});

req.write(data);
req.end();
