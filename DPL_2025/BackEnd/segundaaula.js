// Importa os módulos necessários
const http = require('http');
const fs = require('fs'); 
const path = require('path'); //ler o html
const htmlerro = path.join(__dirname, '404.html');

// Cria o servidor
const server = http.createServer((req, res) => {
  if (req.url === '/') {
    const filePath1 = path.join(__dirname, 'index.html');
    fs.readFile(filePath1, (err, content) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('Erro no servidor');
      } else {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(content);
      }
    });
  }
  else if (req.url === '/mengo') {
    const filePath2 = path.join(__dirname, 'outro.html');
    fs.readFile(filePath2, (err, content) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('Erro no servidor');
      } else {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(content);
      }
    });
  }
  else if (req.url === '/mosca') {
    const filePath4 = path.join(__dirname, 'mosca.html');
    fs.readFile(filePath4, (err, content) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('Erro no servidor');
      } else {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(content);
      }
    });
  }
  else{
    const filePath3 = path.join(__dirname, '404.html');
    fs.readFile(filePath3, (err, content) => {
      if (err) {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Erro no servidor');
      } else {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(content);
      }
    });
  }
});

// Especifica a porta e inicia o servidor
const port = 3000;
server.listen(port, () => {
  console.log(`Servidor roteando em http://localhost:${port}/`);
});
