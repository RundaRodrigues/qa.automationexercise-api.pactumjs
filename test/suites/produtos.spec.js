const { BASE_URL } = require('../config/env');
const { produtoCreateSuccessSchema } = require('../schemas/produtos.schema');
const { buildUser, buildProduct } = require('../helpers/dataFactory');
const { post } = require('../helpers/http');
const { login } = require('../helpers/auth');

describe('Produtos', () => {
  it('POST /produtos - Cadastro de produto + contrato', async () => {
    // Arrange
    const admin = buildUser();

    const created = await post(`${BASE_URL}/usuarios`, admin);
    if (created.status !== 201) {
      throw new Error(`Create admin failed. Status: ${created.status} Body: ${JSON.stringify(created.body)}`);
    }

    const token = await login(admin.email, admin.password);
    const product = buildProduct();

    // Act
    const createdProduct = await post(
      `${BASE_URL}/produtos`,
      product,
      { Authorization: token }
    );

    // Assert
    if (createdProduct.status !== 201) {
      throw new Error(`Create product failed. Status: ${createdProduct.status} Body: ${JSON.stringify(createdProduct.body)}`);
    }

    const { error } = produtoCreateSuccessSchema.validate(createdProduct.body, { abortEarly: false });
    if (error) throw new Error(error.message);
  });
});
