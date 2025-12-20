const todoService = require('../services/todo.service')

// CREATE
exports.createTodo = async (req, res) => {
    try {
        const todo = await todoService.createTodo(req.body)

        return res.status(201).json({
            message: 'Tạo todo thành công',
            data: todo
        })
    } catch (err) {
        return res.status(500).json({
            message: 'Lỗi tạo todo',
            error: err.message
        })
    }
}

// GET LIST
exports.getTodos = async (req, res) => {
    try {
        const todos = await todoService.getTodos(req.query)

        return res.status(200).json({
            message: 'Lấy danh sách thành công',
            data: todos
        })
    } catch (err) {
        return res.status(500).json({
            message: 'Lấy dữ liệu thất bại',
            error: err.message
        })
    }
}

// GET BY ID
exports.getTodoById = async (req, res) => {
    try {
        const todo = await todoService.getTodoById(req.params.id)

        if (!todo) {
            return res.status(404).json({ message: 'Todo not found' })
        }

        return res.status(200).json({
            data: todo
        })
    } catch (err) {
        return res.status(500).json({
            error: err.message
        })
    }
}

// UPDATE
exports.updateTodo = async (req, res) => {
    try {
        const todo = await todoService.updateTodo(req.params.id, req.body)

        if (!todo) {
            return res.status(404).json({ message: 'Todo not found' })
        }

        return res.status(200).json({
            message: 'Update thành công',
            data: todo
        })
    } catch (err) {
        return res.status(500).json({
            error: err.message
        })
    }
}

// TOGGLE COMPLETED
exports.toggleTodo = async (req, res) => {
    try {
        const todo = await todoService.toggleTodo(req.params.id)

        if (!todo) {
            return res.status(404).json({ message: 'Todo not found' })
        }

        return res.status(200).json({
            message: 'Toggle completed thành công',
            data: todo
        })
    } catch (err) {
        return res.status(500).json({
            error: err.message
        })
    }
}

// DELETE
exports.deleteTodo = async (req, res) => {
    try {
        const todo = await todoService.deleteTodo(req.params.id)

        if (!todo) {
            return res.status(404).json({ message: 'Todo not found' })
        }

        return res.status(200).json({
            message: 'Xóa todo thành công'
        })
    } catch (err) {
        return res.status(500).json({
            error: err.message
        })
    }
}

exports.getOverdueTodos = async (req, res) => {
  try {
    const todos = await todoService.getOverdueTodos()

    res.status(200).json({
      message: 'Danh sách todo quá hạn',
      total: todos.length,
      data: todos
    })
  } catch (error) {
    res.status(500).json({
      message: 'Lỗi lấy todo quá hạn',
      error: error.message
    })
  }
}


exports.getTodosPaginated = async (req, res) => {
  try {
    const result = await todoService.getTodosPaginated(req.query)

    res.status(200).json({
      message: 'Lấy todo phân trang thành công',
      ...result
    })
  } catch (error) {
    res.status(500).json({
      message: 'Lỗi phân trang todo',
      error: error.message
    })
  }
}

