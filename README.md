1.How many lines of code did you eliminate by migrating to Express?
2.What was the most surprising thing that Express handled automatically?
3.Why is `express.static()` better than manually using `fs.readFile()`?
4.If you had to add a PUT route to update a task, how would you write it in Express? (Write a short code snippet.)
5.What is one disadvantage of using a framework like Express? (Hint: think about dependencies, learning curve, or abstraction.)

ANSWER: 
1.The project was reduced from about 85 lines of code to 35 lines, eliminating around 50 lines
2.The most surprising feature was express.json(), which automatically parses JSON request bodies. It removed the need for manually collecting request chunks with req.on('data'), req.on('end'), and calling JSON.parse().
3.express.static() automatically serves files from the public folder without writing extra code. It is simpler, cleaner, easier to maintain, and replaces the manual use of fs.readFile() for serving HTML files.
4.app.put('/api/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const updatedTask = req.body.task;

  if (!updatedTask) {
    return res.status(400).json({ error: 'Task is required' });
  }

  tasks[id] = updatedTask;
  res.json({ message: 'Task updated', task: updatedTask });
});
5.One disadvantage is that Express adds external dependencies to the project. Developers also need to learn the framework, and some low-level HTTP details are hidden by its abstraction.
