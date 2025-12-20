const mongoose = require('mongoose')

const todoSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String
        },

        priority: {
            type: String,
            enum: ['Low', 'Medium', 'High'],
            default: 'Medium'
        },

        deadline: {
            type: Date
        },

        completed: {
            type: Boolean,
            default: false
        }

    },
    
    { timestamps: true }
)

module.exports = mongoose.model('Todo', todoSchema)