const Todo = require('../models/todo.model')

const createTodo = (data) => Todo.create(data)

const getTodos = async (query) => {
    const filter = {}

    if (query.status === 'completed') {
        filter.completed = true;
    }

    if (query.status === 'pending') {
        filter.completed = false;
    }

    if (query.priority) {
        filter.priority = query.priority;
    }

    if (query.search) {
        filter.title = {
            $regex: query.search, 
            $options: 'i'
        }
    }

    let sort = {}
    if (query.sort === "deadline") {
        sort.deadline = 1
    }

    if (query.sort === 'priority') {
        sort.priority = -1
    }

    if (query.sort === 'createdAt') {
        sort.createdAt = -1
    }

    return Todo.find(filter).sort(sort)
}

const updateTodo = (id , data) => {
    Todo.findByIdAndUpdate(id, data, {new: true});
}

const deleteTodo = (id) => {
    Todo.findByIdAndDelete(id);
}


module.exports = {
    createTodo,
    getTodos,
    updateTodo,
    deleteTodo
}