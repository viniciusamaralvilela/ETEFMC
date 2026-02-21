//import o modulo
const http = require('http')

//criando o servidor
const server = http.createServer((req, res) => {
    if (req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Bem-vindo à página inicial! Teste do status 200');
  } else if (req.url === '/umxx') {
    res.writeHead(100, { 'Content-Type': 'text/plain' });
    res.end('status 100');
  }
  else if (req.url === '/tresxx') {
    res.writeHead(302, { 'Content-Type': 'text/plain' });
    res.end('Status 302');
  }
  else if (req.url === '/quatroxx') {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('status 404');
  }
  else if (req.url === '/cincoxx') {
    res.writeHead(501, { 'Content-Type': 'text/plain' });
    res.end('Status 501');
  }
});

//especificando a porta
const port = 3000;
server.listen(port, () => {
    console.log(`Servidor roteando em http://localhost:${port}/`);
});