const { BASE_URL } = require('../config/env');
const { loginSuccessSchema } = require('../schemas/login.schema');
const { buildUser } = require('../helpers/dataFactory');
const { post } = require('../helpers/http');

describe('Login', () => {
  it('POST /login - Login com sucesso + contrato', async () => {
    // Arrange
    const user = buildUser();

    const created = await post(`${BASE_URL}/usuarios`, user);
    if (created.status !== 201) {
      throw new Error(`Create user failed. Status: ${created.status} Body: ${JSON.stringify(created.body)}`);
    }

    // Act
    const logged = await post(`${BASE_URL}/login`, { email: user.email, password: user.password });

    // Assert
    if (logged.status !== 200) {
      throw new Error(`Login failed. Status: ${logged.status} Body: ${JSON.stringify(logged.body)}`);
    }

    const { error } = loginSuccessSchema.validate(logged.body, { abortEarly: false });
    if (error) throw new Error(error.message);
  });
});
