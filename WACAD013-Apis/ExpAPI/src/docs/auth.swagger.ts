
/**
 * @openapi
 * /auth/login:
 *   post:
 *     tags:
 *       - Auth
 *     summary: Realizar login
 *     description: Autentica o usuário por e-mail e senha e inicia uma sessão.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: cliente@example.com
 *               password:
 *                 type: string
 *                 format: password
 *                 example: suaSenha
 *     responses:
 *       200:
 *         description: Login realizado com sucesso.
 *       400:
 *         description: E-mail ou senha não informados.
 *       401:
 *         description: E-mail ou senha inválidos.
 *       500:
 *         description: Erro interno ao realizar login.
 *
 * /auth/logout:
 *   post:
 *     tags:
 *       - Auth
 *     summary: Encerrar sessão
 *     description: Encerra a sessão atual e remove o cookie de autenticação.
 *     responses:
 *       200:
 *         description: Logout realizado com sucesso.
 *       500:
 *         description: Erro ao encerrar sessão.
 *
 * /auth/test:
 *   get:
 *     tags:
 *       - Auth
 *     summary: Verificar autenticação
 *     description: Verifica se existe um usuário autenticado na sessão.
 *     security:
 *       - sessionAuth: []
 *     responses:
 *       200:
 *         description: Usuário autenticado.
 *       401:
 *         description: Usuário não autenticado.
 *
 * /auth/admin:
 *   get:
 *     tags:
 *       - Auth
 *     summary: Verificar acesso de administrador
 *     description: Permite acesso somente a usuários administradores.
 *     security:
 *       - sessionAuth: []
 *     responses:
 *       200:
 *         description: Administrador autenticado.
 *       401:
 *         description: Usuário não autenticado.
 *       403:
 *         description: Acesso negado.
 */
export {};

