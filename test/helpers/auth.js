const { BASE_URL } = require('../config/env');
const { post } = require('./http');

async function login(email, password) {
  const { status, body } = await post(`${BASE_URL}/login`, { email, password });

  if (status !== 200) {
    throw new Error(`Login failed. Status: ${status} Body: ${JSON.stringify(body)}`);
  }
  if (!body || !body.authorization) {
    throw new Error(`Login response missing authorization. Body: ${JSON.stringify(body)}`);
  }

  return body.authorization;
}

module.exports = { login };
