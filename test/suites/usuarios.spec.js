const { BASE_URL } = require('../config/env');
const { usuarioCreateSuccessSchema } = require('../schemas/usuarios.schema');
const { buildUser } = require('../helpers/dataFactory');
const { post, del } = require('../helpers/http');

describe('Usuários', () => {
  it('POST /usuarios - Criação de usuário + contrato', async () => {
    // Arrange
    const user = buildUser();

    // Act
    const { status, body } = await post(`${BASE_URL}/usuarios`, user);

    // Assert
    if (status !== 201) {
      throw new Error(`Create user failed. Status: ${status} Body: ${JSON.stringify(body)}`);
    }

    const { error } = usuarioCreateSuccessSchema.validate(body, { abortEarly: false });
    if (error) throw new Error(error.message);
  });

  it('DELETE /usuarios/{_id} - Exclusão do usuário por Id', async () => {
    // Arrange
    const user = buildUser();
    const created = await post(`${BASE_URL}/usuarios`, user);

    if (created.status !== 201) {
      throw new Error(`Create user failed. Status: ${created.status} Body: ${JSON.stringify(created.body)}`);
    }

    const userId = created.body && created.body._id;
    if (!userId) {
      throw new Error(`Missing _id in create user response. Body: ${JSON.stringify(created.body)}`);
    }

    // Act
    const deleted = await del(`${BASE_URL}/usuarios/${userId}`);

    // Assert
    if (deleted.status !== 200) {
      throw new Error(`Delete user failed. Status: ${deleted.status} Body: ${JSON.stringify(deleted.body)}`);
    }
  });
});
