const express = require('express')
const router = express.Router()
const controller = require('../controllers/todo.controller')

/**
 * @swagger
 * components:
 *   schemas:
 *     Todo:
 *       type: object
 *       required:
 *         - title
 *       properties:
 *         _id:
 *           type: string
 *           example: 65a1f0b9c9e77a0012345678
 *         title:
 *           type: string
 *           example: Học Swagger
 *         description:
 *           type: string
 *           example: Viết swagger cho backend
 *         priority:
 *           type: string
 *           enum: [Low, Medium, High]
 *           example: Medium
 *         deadline:
 *           type: string
 *           format: date
 *           example: 2025-12-31
 *         completed:
 *           type: boolean
 *           example: false
 *         createdAt:
 *           type: string
 *           format: date-time
 */

/**
 * @swagger
 * /api/todos:
 *   get:
 *     summary: Lấy danh sách todo
 *     tags: [Todo]
 *     responses:
 *       200:
 *         description: Danh sách todo
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Todo'
 */
router.get('/', controller.getTodos)

/**
 * @swagger
 * /api/todos:
 *   post:
 *     summary: Tạo todo mới
 *     tags: [Todo]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *             properties:
 *               title:
 *                 type: string
 *                 example: Làm backend Todo
 *               description:
 *                 type: string
 *                 example: Viết API cho todo list
 *               priority:
 *                 type: string
 *                 enum: [Low, Medium, High]
 *                 example: High
 *               deadline:
 *                 type: string
 *                 format: date
 *                 example: 2025-12-20
 *     responses:
 *       201:
 *         description: Tạo todo thành công
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Todo'
 *       400:
 *         description: Dữ liệu không hợp lệ
 */
router.post('/', controller.createTodo)

/**
 * @swagger
 * /api/todos/{id}:
 *   put:
 *     summary: Cập nhật todo
 *     tags: [Todo]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Todo'
 *     responses:
 *       200:
 *         description: Cập nhật thành công
 *       404:
 *         description: Không tìm thấy todo
 */
router.put('/:id', controller.updateTodo)

/**
 * @swagger
 * /api/todos/{id}:
 *   delete:
 *     summary: Xóa todo
 *     tags: [Todo]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Xóa thành công
 *       404:
 *         description: Không tìm thấy todo
 */
router.delete('/:id', controller.deleteTodo)

module.exports = router
