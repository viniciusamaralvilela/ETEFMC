//import o modulo
const http = require('http')

//criando o servidor
const server = http.createServer((req, res) => {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain');
    res.end('Prado feio pra diabo!\n');
});

//especificando a porta
const port = 3000;
server.listen(port, () => {
    console.log(`Servidor roteando em http://localhost:${port}/`);
});