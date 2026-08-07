const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

// Default tasks
let tasks = [
    'Learn Node.js',
    'Build a server',
    'Feel the pain of manual parsing'
];

// Middleware
app.use(express.json());
app.use(cors());
app.use(express.static(path.join(__dirname, 'public')));

// GET all tasks
app.get('/api/tasks', (req, res) => {
    res.json(tasks);
});

// POST a new task
app.post('/api/tasks', (req, res) => {
    const newTask = req.body.task;

    if (!newTask) {
        return res.status(400).json({
            error: 'Task is required'
        });
    }

    tasks.push(newTask);

    console.log(`New task added: ${newTask}`);

    res.status(201).json({
        message: 'Task created',
        task: newTask
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        error: 'Route not found'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Express server running at http://localhost:${PORT}`);
});













     







