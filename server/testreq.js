const http = require('http'
const data = JSON.stringify({ email:'test@example.com', password:'test1234' }); 
const options = { hostname:'localhost', port:5000, path:'/api/auth/login', method:'POST', headers:{ 'Content-Type':'application/json', 'Content-Length': Buffer.byteLength(data) } }; 
const req = http.request(options, res = console.log('STATUS', res.statusCode); res.setEncoding('utf8'); res.on('data', d =; }); 
req.on('error', err =, err)); 
req.write(data); 
req.end(); 
