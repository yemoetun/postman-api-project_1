const express = require('express');
const app = express();
app.use(express.json()); // parse JSON request bodies
let tasks = []; // in-memory storage (resets when server restarts)
let nextId = 1;
// GET /tasks - return all tasks
app.get('/tasks', (req, res) => {
 res.json(tasks);
});
// GET /tasks/:id - return one task
app.get('/tasks/:id', (req, res) => {
 const task = tasks.find(t => t.id === parseInt(req.params.id));
 if (!task) return res.status(404).json({ error: 'Task not found' });
 res.json(task);
});
// POST /tasks - create a new task
app.post('/tasks', (req, res) => {
 const { title } = req.body;
 if (!title) return res.status(400).json({ error: 'Title is required' });
 const task = { id: nextId++, title, completed: false };
 tasks.push(task);
 res.status(201).json(task);
});
// PUT /tasks/:id - update a task
app.put('/tasks/:id', (req, res) => {
 const task = tasks.find(t => t.id === parseInt(req.params.id));

 if (!task) return res.status(404).json({ error: 'Task not found' });
 const { title, completed } = req.body;
 if (title !== undefined) task.title = title;
 if (completed !== undefined) task.completed = completed;
 res.json(task);
});
// DELETE /tasks/:id - delete a task
app.delete('/tasks/:id', (req, res) => {
 const index = tasks.findIndex(t => t.id === parseInt(req.params.id));
 if (index === -1) return res.status(404).json({ error: 'Task not found' });
 tasks.splice(index, 1);
 res.status(204).send(); // 204 = success, no content
});
app.listen(3000, () => console.log('Server running on http://localhost:3000'));