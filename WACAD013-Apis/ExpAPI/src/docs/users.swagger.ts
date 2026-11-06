
/**
 * @openapi
 * components:
 *   schemas:
 *     User:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         name:
 *           type: string
 *           example: João Silva
 *         email:
 *           type: string
 *           format: email
 *           example: joao@example.com
 *         userTypeId:
 *           type: integer
 *           example: 2
 *         userType:
 *           type: object
 *           properties:
 *             id:
 *               type: integer
 *               example: 2
 *             name:
 *               type: string
 *               enum: [ADMIN, CLIENT]
 *               example: CLIENT
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *
 *     UserInput:
 *       type: object
 *       required:
 *         - name
 *         - email
 *         - password
 *         - userTypeId
 *       properties:
 *         name:
 *           type: string
 *           minLength: 3
 *           example: João Silva
 *         email:
 *           type: string
 *           format: email
 *           example: joao@example.com
 *         password:
 *           type: string
 *           format: password
 *           minLength: 6
 *           example: senha123
 *         userTypeId:
 *           type: integer
 *           minimum: 1
 *           description: ID do tipo CLIENT cadastrado no banco.
 *           example: 2
 *
 *     UserUpdate:
 *       type: object
 *       minProperties: 1
 *       properties:
 *         name:
 *           type: string
 *           minLength: 3
 *           example: João Atualizado
 *         email:
 *           type: string
 *           format: email
 *           example: joao.novo@example.com
 *         password:
 *           type: string
 *           format: password
 *           minLength: 6
 *           example: novaSenha123
 *         userTypeId:
 *           type: integer
 *           minimum: 1
 *           example: 2
 *
 * /users:
 *   post:
 *     tags:
 *       - Users
 *     summary: Cadastrar cliente
 *     description: Cadastro público permitido somente para usuários do tipo CLIENT.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UserInput'
 *     responses:
 *       201:
 *         description: Cliente cadastrado com sucesso.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       400:
 *         description: Dados inválidos.
 *       403:
 *         description: Cadastro público não permitido para ADMIN.
 *       409:
 *         description: E-mail já cadastrado.
 *       500:
 *         description: Erro interno ou tipo CLIENT não configurado.
 *
 *   get:
 *     tags:
 *       - Users
 *     summary: Listar usuários
 *     description: Retorna todos os usuários. Acesso exclusivo de administradores.
 *     security:
 *       - sessionAuth: []
 *     responses:
 *       200:
 *         description: Lista de usuários retornada.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/User'
 *       401:
 *         description: Usuário não autenticado.
 *       403:
 *         description: Acesso negado.
 *       500:
 *         description: Erro ao listar usuários.
 *
 * /users/{id}:
 *   get:
 *     tags:
 *       - Users
 *     summary: Consultar usuário pelo ID
 *     description: Consulta um usuário. Acesso exclusivo de administradores.
 *     security:
 *       - sessionAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: ID do usuário.
 *     responses:
 *       200:
 *         description: Usuário encontrado.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       400:
 *         description: ID inválido.
 *       401:
 *         description: Usuário não autenticado.
 *       403:
 *         description: Acesso negado.
 *       404:
 *         description: Usuário não encontrado.
 *       500:
 *         description: Erro ao consultar usuário.
 *
 *   put:
 *     tags:
 *       - Users
 *     summary: Atualizar usuário
 *     description: Atualiza um usuário. Acesso exclusivo de administradores.
 *     security:
 *       - sessionAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: ID do usuário.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UserUpdate'
 *     responses:
 *       200:
 *         description: Usuário atualizado com sucesso.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       400:
 *         description: Dados ou tipo de usuário inválidos.
 *       401:
 *         description: Usuário não autenticado.
 *       403:
 *         description: Acesso negado.
 *       404:
 *         description: Usuário não encontrado.
 *       409:
 *         description: E-mail já cadastrado.
 *       500:
 *         description: Erro ao atualizar usuário.
 *
 *   delete:
 *     tags:
 *       - Users
 *     summary: Excluir usuário
 *     description: Exclui um usuário. Acesso exclusivo de administradores.
 *     security:
 *       - sessionAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: ID do usuário.
 *     responses:
 *       200:
 *         description: Usuário excluído com sucesso.
 *       400:
 *         description: ID inválido.
 *       401:
 *         description: Usuário não autenticado.
 *       403:
 *         description: Acesso negado.
 *       404:
 *         description: Usuário não encontrado.
 *       500:
 *         description: Erro ao excluir usuário.
 */
export {};

