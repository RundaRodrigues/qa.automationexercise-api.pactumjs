const pactum = require('pactum');

pactum.request.setDefaultTimeout(20000);

function getBodyFromSpec(spec) {
  // Pactum pode expor de formas diferentes conforme a versão
  if (spec.response && typeof spec.response === 'function') {
    const r = spec.response();
    if (r && r.body !== undefined) return r.body;
  }
  if (spec.res && spec.res.body !== undefined) return spec.res.body;
  if (spec._response && spec._response.body !== undefined) return spec._response.body;

  return undefined;
}

function getStatusFromSpec(spec) {
  if (spec.statusCode && typeof spec.statusCode === 'function') return spec.statusCode();
  if (spec.res && spec.res.statusCode) return spec.res.statusCode;
  if (spec._response && spec._response.statusCode) return spec._response.statusCode;
  return undefined;
}

async function post(url, json, headers = {}) {
  const spec = pactum.spec();

  spec.post(url).withJson(json);

  if (headers && Object.keys(headers).length) {
    spec.withHeaders(headers);
  }

  await spec.toss();

  const body = getBodyFromSpec(spec);
  const status = getStatusFromSpec(spec);

  return { spec, body, status };
}

async function del(url, headers = {}) {
  const spec = pactum.spec();

  spec.delete(url);

  if (headers && Object.keys(headers).length) {
    spec.withHeaders(headers);
  }

  await spec.toss();

  const body = getBodyFromSpec(spec);
  const status = getStatusFromSpec(spec);

  return { spec, body, status };
}

module.exports = { post, del };
