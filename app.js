const express = require('express')
const cors = require('cors')
const todoRoutes = require('./routes/todo.router')
const setupSwagger = require('./config/swagger')

const app = express()

app.use(cors())
app.use(express.json())

app.use('/api/todos', todoRoutes)

setupSwagger(app)

module.exports = app
