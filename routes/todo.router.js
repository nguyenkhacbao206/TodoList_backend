const express = require('express')
const router = express.Router()
const controller = require('../controllers/todo.controller')
const swagger = require('../config/swagger')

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
 *     parameters:
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [completed, pending]
 *       - in: query
 *         name: priority
 *         schema:
 *           type: string
 *           enum: [Low, Medium, High]
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *       - in: query
 *         name: sort
 *         schema:
 *           type: string
 *           enum: [deadline, priority, createdAt]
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
 *               priority:
 *                 type: string
 *                 enum: [Low, Medium, High]
 *               deadline:
 *                 type: string
 *                 format: date
 *     responses:
 *       201:
 *         description: Tạo todo thành công
 */
router.post('/', controller.createTodo)

/**
 * @swagger
 * /api/todos/{id}:
 *   get:
 *     summary: Lấy chi tiết todo
 *     tags: [Todo]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Thành công
 *       404:
 *         description: Không tìm thấy todo
 */
router.get('/:id', controller.getTodoById)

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
 *       required: true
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
 * /api/todos/{id}/toggle:
 *   patch:
 *     summary: Đánh dấu hoàn thành / chưa hoàn thành
 *     tags: [Todo]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Toggle thành công
 *       404:
 *         description: Không tìm thấy todo
 */
router.patch('/:id/toggle', controller.toggleTodo)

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

/**
 * @swagger
 * /api/todos/overdue:
 *   get:
 *     summary: Lấy danh sách todo quá hạn
 *     tags: [Todo]
 *     responses:
 *       200:
 *         description: Todo quá hạn
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Todo'
 */
router.get('/overdue', controller.getOverdueTodos)


/**
 * @swagger
 * /api/todos/paginate:
 *   get:
 *     summary: Lấy todo có phân trang
 *     tags: [Todo]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           example: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           example: 10
 *     responses:
 *       200:
 *         description: Danh sách todo phân trang
 */
router.get('/paginate', controller.getTodosPaginated)


module.exports = router
