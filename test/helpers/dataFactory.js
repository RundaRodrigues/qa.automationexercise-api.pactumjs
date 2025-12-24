function randomString(prefix = 'qa') {
  return `${prefix}_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
}

function buildUser() {
  return {
    nome: randomString('User'),
    email: `${randomString('email')}@test.com`,
    password: '123456',
    administrador: 'true'
  };
}

function buildProduct() {
  return {
    nome: randomString('Product'),
    preco: 10,
    descricao: 'Produto de teste',
    quantidade: 5
  };
}

module.exports = { buildUser, buildProduct };
