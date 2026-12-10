
const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html' });

    res.end(`
        <h1>Welcome to My DevOps Project!</h1>
        <p>My application is deployed using an automated CI/CD pipeline!</p>
    `);
});

server.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
