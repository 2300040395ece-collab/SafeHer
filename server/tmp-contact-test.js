const jwt = require('jsonwebtoken');
const http = require('http');

const token = jwt.sign({ id: '64f1234567890abcdef12345' }, process.env.JWT_SECRET || 'SafeHerSecret123', { expiresIn: '7d' });
const payload = JSON.stringify({ name: 'Test Contact', phone: '+919876543210' });

const req = http.request({
  hostname: 'localhost',
  port: 5000,
  path: '/api/contact/add',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`,
    'Content-Length': Buffer.byteLength(payload)
  }
}, (res) => {
  let data = '';
  res.on('data', (chunk) => data += chunk);
  res.on('end', () => {
    console.log('status', res.statusCode);
    console.log(data);
  });
});

req.on('error', (err) => {
  console.error(err);
  process.exit(1);
});

req.write(payload);
req.end();
