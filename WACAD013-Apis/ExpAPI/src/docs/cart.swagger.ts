
/**
 * @openapi
 * components:
 *   schemas:
 *     CartItem:
 *       type: object
 *       properties:
 *         productId:
 *           type: integer
 *           example: 1
 *         quantity:
 *           type: integer
 *           example: 2
 *
 *     CartItemInput:
 *       type: object
 *       required:
 *         - productId
 *         - quantity
 *       properties:
 *         productId:
 *           type: integer
 *           minimum: 1
 *           example: 1
 *         quantity:
 *           type: integer
 *           minimum: 1
 *           example: 2
 *
 *     PurchaseItem:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         purchaseId:
 *           type: integer
 *           example: 1
 *         productId:
 *           type: integer
 *           example: 1
 *         quantity:
 *           type: integer
 *           example: 2
 *         unitPrice:
 *           type: number
 *           example: 119.90
 *
 *     Purchase:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         userId:
 *           type: integer
 *           example: 2
 *         createdAt:
 *           type: string
 *           format: date-time
 *         items:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/PurchaseItem'
 *
 * /cart/items:
 *   post:
 *     tags:
 *       - Cart
 *     summary: Adicionar produto ao carrinho
 *     description: Adiciona um produto ao carrinho da sessão, respeitando o estoque disponível.
 *     security:
 *       - sessionAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CartItemInput'
 *     responses:
 *       200:
 *         description: Produto adicionado ao carrinho.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 mensagem:
 *                   type: string
 *                   example: Produto adicionado ao carrinho.
 *                 cart:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/CartItem'
 *       400:
 *         description: Dados inválidos ou quantidade maior que o estoque disponível.
 *       401:
 *         description: Usuário não autenticado.
 *       404:
 *         description: Produto não encontrado.
 *       500:
 *         description: Erro ao adicionar produto ao carrinho.
 *
 * /cart:
 *   get:
 *     tags:
 *       - Cart
 *     summary: Consultar carrinho
 *     description: Retorna os produtos e quantidades armazenados na sessão do usuário.
 *     security:
 *       - sessionAuth: []
 *     responses:
 *       200:
 *         description: Carrinho consultado com sucesso.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 cart:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/CartItem'
 *       401:
 *         description: Usuário não autenticado.
 *
 * /cart/checkout:
 *   post:
 *     tags:
 *       - Cart
 *     summary: Finalizar compra
 *     description: Registra a compra no banco de dados, atualiza o estoque e limpa o carrinho após a confirmação.
 *     security:
 *       - sessionAuth: []
 *     responses:
 *       201:
 *         description: Compra finalizada com sucesso.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 mensagem:
 *                   type: string
 *                   example: Compra finalizada com sucesso.
 *                 purchase:
 *                   $ref: '#/components/schemas/Purchase'
 *       400:
 *         description: Carrinho vazio, produto inexistente, estoque insuficiente ou falha ao finalizar compra.
 *       401:
 *         description: Usuário não autenticado.
 */
export {};

