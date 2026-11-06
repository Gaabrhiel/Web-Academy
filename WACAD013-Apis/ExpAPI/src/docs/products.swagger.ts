
/**
 * @openapi
 * components:
 *   schemas:
 *     Product:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         name:
 *           type: string
 *           example: Mouse Gamer
 *         description:
 *           type: string
 *           nullable: true
 *           example: Mouse USB com iluminação RGB
 *         price:
 *           type: number
 *           format: double
 *           example: 119.90
 *         quantity:
 *           type: integer
 *           example: 20
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *
 *     ProductInput:
 *       type: object
 *       required:
 *         - name
 *         - price
 *         - quantity
 *       properties:
 *         name:
 *           type: string
 *           minLength: 3
 *           maxLength: 191
 *           example: Mouse Gamer
 *         description:
 *           type: string
 *           maxLength: 191
 *           nullable: true
 *           example: Mouse USB com iluminação RGB
 *         price:
 *           type: number
 *           exclusiveMinimum: 0
 *           example: 119.90
 *         quantity:
 *           type: integer
 *           minimum: 0
 *           example: 20
 *
 *     ProductUpdate:
 *       type: object
 *       minProperties: 1
 *       properties:
 *         name:
 *           type: string
 *           minLength: 3
 *           maxLength: 191
 *           example: Mouse Gamer Atualizado
 *         description:
 *           type: string
 *           maxLength: 191
 *           nullable: true
 *           example: Nova descrição
 *         price:
 *           type: number
 *           exclusiveMinimum: 0
 *           example: 129.90
 *         quantity:
 *           type: integer
 *           minimum: 0
 *           example: 15
 *
 * /products:
 *   get:
 *     tags:
 *       - Products
 *     summary: Listar todos os produtos
 *     description: Retorna todos os produtos cadastrados.
 *     responses:
 *       200:
 *         description: Lista de produtos retornada com sucesso.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Product'
 *       500:
 *         description: Erro ao listar produtos.
 *
 *   post:
 *     tags:
 *       - Products
 *     summary: Cadastrar produto
 *     description: Cadastra um produto. Somente administradores podem executar.
 *     security:
 *       - sessionAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProductInput'
 *     responses:
 *       201:
 *         description: Produto cadastrado com sucesso.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       400:
 *         description: Dados inválidos.
 *       401:
 *         description: Usuário não autenticado.
 *       403:
 *         description: Acesso negado.
 *       500:
 *         description: Erro ao cadastrar produto.
 *
 * /products/{id}:
 *   get:
 *     tags:
 *       - Products
 *     summary: Consultar produto pelo ID
 *     description: Busca um produto pelo identificador.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: ID do produto.
 *     responses:
 *       200:
 *         description: Produto encontrado.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       400:
 *         description: ID inválido.
 *       404:
 *         description: Produto não encontrado.
 *       500:
 *         description: Erro ao consultar produto.
 *
 *   put:
 *     tags:
 *       - Products
 *     summary: Atualizar produto
 *     description: Atualiza um produto. Somente administradores podem executar.
 *     security:
 *       - sessionAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: ID do produto.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProductUpdate'
 *     responses:
 *       200:
 *         description: Produto atualizado com sucesso.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       400:
 *         description: ID ou dados inválidos.
 *       401:
 *         description: Usuário não autenticado.
 *       403:
 *         description: Acesso negado.
 *       404:
 *         description: Produto não encontrado.
 *       500:
 *         description: Erro ao atualizar produto.
 *
 *   delete:
 *     tags:
 *       - Products
 *     summary: Excluir produto
 *     description: Exclui um produto. Somente administradores podem executar.
 *     security:
 *       - sessionAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: ID do produto.
 *     responses:
 *       200:
 *         description: Produto excluído com sucesso.
 *       400:
 *         description: ID inválido.
 *       401:
 *         description: Usuário não autenticado.
 *       403:
 *         description: Acesso negado.
 *       404:
 *         description: Produto não encontrado.
 *       500:
 *         description: Erro ao excluir produto.
 */
export {};
