import { Router } from 'express';
import * as financingController from '../controllers/financing.controller';

const router = Router();

/**
 * @swagger
 * /financings:
 *   get:
 *     summary: Lista todos os financiamentos
 *     tags: [Financings]
 *     responses:
 *       200:
 *         description: Lista de financiamentos
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Financing'
 */
router.get('/', financingController.getAllFinancings);

/**
 * @swagger
 * /financings/{id}:
 *   get:
 *     summary: Busca um financiamento por ID
 *     tags: [Financings]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID do financiamento
 *     responses:
 *       200:
 *         description: Financiamento encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Financing'
 *       404:
 *         description: Financiamento não encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/:id', financingController.getFinancingById);

/**
 * @swagger
 * /financings:
 *   post:
 *     summary: Cria um novo financiamento
 *     tags: [Financings]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/FinancingInput'
 *     responses:
 *       201:
 *         description: Financiamento criado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Financing'
 *       400:
 *         description: Dados inválidos
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.post('/', financingController.createFinancing);

/**
 * @swagger
 * /financings/{id}:
 *   put:
 *     summary: Atualiza um financiamento
 *     tags: [Financings]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID do financiamento
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/FinancingInput'
 *     responses:
 *       200:
 *         description: Financiamento atualizado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Financing'
 *       404:
 *         description: Financiamento não encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.put('/:id', financingController.updateFinancing);

/**
 * @swagger
 * /financings/{id}:
 *   delete:
 *     summary: Remove um financiamento
 *     tags: [Financings]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID do financiamento
 *     responses:
 *       200:
 *         description: Financiamento removido
 *       404:
 *         description: Financiamento não encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.delete('/:id', financingController.deleteFinancing);

export default router;
