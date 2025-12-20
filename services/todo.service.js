const Todo = require('../models/todo.model')

const createTodo = (data) => Todo.create(data)

const getTodos = async (query) => {
    const filter = {}

    if (query.status === 'completed') filter.completed = true
    if (query.status === 'pending') filter.completed = false

    if (query.priority) filter.priority = query.priority

    if (query.deadline === 'overdue') {
        filter.deadline = { $lt: new Date() }
    }

    if (query.deadline === 'upcoming') {
        filter.deadline = { $gte: new Date() }
    }

    if (query.search) {
        filter.$or = [
            { title: { $regex: query.search, $options: 'i' } },
            { description: { $regex: query.search, $options: 'i' } }
        ]
    }

    let sort = {}
    if (query.sort) {
        sort[query.sort] = query.order === 'asc' ? 1 : -1
    }

    return Todo.find(filter).sort(sort)
}

const getTodoById = (id) => {
    return Todo.findById(id)
}

const updateTodo = (id, data) => {
    return Todo.findByIdAndUpdate(id, data, { new: true })
}

const updateTodoStatus = (id, completed) => {
    return Todo.findByIdAndUpdate(id, { completed }, { new: true })
}

const deleteTodo = (id) => {
    return Todo.findByIdAndDelete(id)
}

const getTodoStats = async () => {
    const total = await Todo.countDocuments()
    const completed = await Todo.countDocuments({ completed: true })
    const pending = await Todo.countDocuments({ completed: false })
    const overdue = await Todo.countDocuments({
        completed: false,
        deadline: { $lt: new Date() }
    })

    return { total, completed, pending, overdue }
}

module.exports = {
    createTodo,
    getTodos,
    getTodoById,
    updateTodo,
    updateTodoStatus,
    deleteTodo,
    getTodoStats
}
