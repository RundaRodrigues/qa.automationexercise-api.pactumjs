const pactum = require('pactum');

// Timeout padrão para todas as requests
pactum.request.setDefaultTimeout(20000); // 20s

module.exports = pactum;
