const todoService = require('../services/todo.service')

exports.createTodo = async (req, res) => {
    try {
        const todo = await todoService.createTodo(req.body)

        if (!todo) {
            res.status(404).json({
                message: 'todo not found'
            })
        }

        res.status(201).json({
            messeage: 'tạo thành công todolist',
            data: todo
        })
    } catch (err) {
        res.status(500).json({
            messeage: 'lỗi tạo todolist',
            err: err.messeage
        })
    }
}

exports.getTodos = async (req, res) => {
    try {
        const todos = await todoService.getTodos(req.query)

        if (!todos) {
            res.status(400).json({
                message: "bad request"
            })
        }

        res.status(200).json({
            message: 'lấy dữ liệu thành công',
            data: todos
        })
    } catch (err) {

        res.status(500).json({
            message: 'lấy dữ liệu thất bại',
            error: err.message
        })
    }
}

exports.updateTodo = async (req, res) => {
    try {
        const todo = await todoService.updateTodo(req.params.id, req.body)

        if (!todo) {
            res.status(404).json({
                message: 'not found'
            })
        }

        res.status(200).json({
            message: 'update thành công',
            data: todo
        })
    } catch(err) {

        res.status(500).json({
            message: 'lấy dữ liệu thất bại',
            error: err.message
        })
    }
}


exports.deleteTodo = async (req, res) => {
  try {
    const todo = await todoService.deleteTodo(req.params.id)

    if (!todo) {
      return res.status(404).json({
        message: 'Todo not found'
      })
    }

    res.status(200).json({
      message: 'Todo deleted successfully'
    })
  } catch (error) {
    res.status(500).json({
      message: 'Failed to delete todo',
      error: error.message
    })
  }
}