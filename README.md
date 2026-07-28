1.What was the most "painful" part of building this without a framework?
Why do you think we need to manually collect "chunks" of data in the POST route?
What HTTP status code did we return when a task was successfully created, and why?
If you had to add a DELETE route, what would the code look like? (Write a short pseudo-code snippet.)

Answers:
1. The most painful part was manually handling the HTTP requests and responses
2. In Node.js, the request body is received as a stream, meaning the data arrives in small pieces called chunks instead of all at once
3. The server returned 201 Created because a new task was successfully added
4. if (pathname === '/api/tasks' && method === 'DELETE') {
    

    
    if (taskExists) {
        

        res.writeHead(200, {
            'Content-Type': 'application/json'
        });
        res.end(JSON.stringify({
            message: 'Task deleted successfully'
        }));
    } else {
        res.writeHead(404, {
            'Content-Type': 'application/json'
        });
        res.end(JSON.stringify({
            error: 'Task not found'
        }));
    }
}
