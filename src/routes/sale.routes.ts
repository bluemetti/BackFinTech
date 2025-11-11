import { Router } from 'express';
import * as saleController from '../controllers/sale.controller';

const router = Router();

/**
 * @swagger
 * /sales:
 *   get:
 *     summary: Lista todas as vendas realizadas
 *     tags: [Sales]
 *     responses:
 *       200:
 *         description: Lista de vendas cadastradas
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Sale'
 */
router.get('/', saleController.getAllSales);

/**
 * @swagger
 * /sales/{id}:
 *   get:
 *     summary: Detalha uma venda específica
 *     tags: [Sales]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID da venda
 *     responses:
 *       200:
 *         description: Venda encontrada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Sale'
 *       404:
 *         description: Venda não encontrada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/:id', saleController.getSaleById);

/**
 * @swagger
 * /sales:
 *   post:
 *     summary: Registra uma nova venda
 *     tags: [Sales]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/SaleInput'
 *     responses:
 *       201:
 *         description: Venda criada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Sale'
 */
router.post('/', saleController.createSale);

/**
 * @swagger
 * /sales/{id}:
 *   put:
 *     summary: Atualiza os dados de uma venda
 *     tags: [Sales]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID da venda
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/SaleInput'
 *     responses:
 *       200:
 *         description: Venda atualizada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Sale'
 *       404:
 *         description: Venda não encontrada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.put('/:id', saleController.updateSale);

/**
 * @swagger
 * /sales/{id}:
 *   delete:
 *     summary: Remove uma venda
 *     tags: [Sales]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *     responses:
 *       204:
 *         description: Venda removida
 *       404:
 *         description: Venda não encontrada
 */
router.delete('/:id', saleController.deleteSale);

export default router;
