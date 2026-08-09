const axios = require('axios');

const apiBase = 'http://localhost:5000/api';
const user = {
  name: 'Test User',
  email: 'testuser+safeher@example.com',
  password: 'TestPass123!',
  phone: '+1234567890',
};

(async () => {
  try {
    const register = await axios.post(`${apiBase}/auth/register`, user, {
      headers: { 'Content-Type': 'application/json' },
    });
    console.log('REGISTER', register.status, register.data.message);
  } catch (error) {
    if (error.response) {
      console.log('REGISTER', error.response.status, error.response.data.message || error.response.data);
    } else {
      console.error('REGISTER ERROR', error.message);
      process.exit(1);
    }
  }

  try {
    const login = await axios.post(
      `${apiBase}/auth/login`,
      { email: user.email, password: user.password },
      { headers: { 'Content-Type': 'application/json' } }
    );
    console.log('LOGIN', login.status, login.data.message);
    const token = login.data.token;

    const sos = await axios.post(
      `${apiBase}/alert/send`,
      { latitude: 12.34, longitude: 56.78 },
      { headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' } }
    );
    console.log('SOS', sos.status, 'OK');
    console.log(JSON.stringify(sos.data, null, 2));
  } catch (error) {
    if (error.response) {
      console.error('SOS ERROR', error.response.status, JSON.stringify(error.response.data, null, 2));
    } else {
      console.error('SOS ERROR', error.message);
    }
    process.exit(1);
  }
})();
