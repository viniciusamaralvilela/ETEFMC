const express = require('express'); //importa
const app = express(); //instacia do servidor: para as rotas
app.use(express.json()); //entender json
const fs = require('fs'); //manipula arquivos 
const path = require('path'); //ajuda a montar caminhos de pastas/arquivos de forma segura.

let autenticado = []; 
app.post('/login', (req, res) => {
    const {usuario, senha} = req.body; //api feita aqui
    // Lê o arquivo de usuários
    const dataPath = path.join(__dirname, 'users', 'users.json'); //cria o caminho completo
    const fileData = fs.readFileSync(dataPath, 'utf-8'); //le o datapath, ou seja, o caminho
    const users = JSON.parse(fileData); //Converte esse texto em objeto JavaScript
    // Verifica se existe um usuário com essas credenciais
    const user = users.find(u => u.usuario === usuario && u.senha === senha);
    if (user) {
        if (autenticado.includes(usuario)) {
            res.statusCode = 200;
            res.send(`<h3>Login realizado com sucesso! Bem-vindo, ${usuario}.</h3>`); //o includes compara referencias de memoria, não objeto
        }
        else{
            res.statusCode = 200;
            autenticado.push(usuario);
            res.send(`<h3>Login realizado com sucesso! Bem-vindo, ${usuario}.</h3>`);
        }
    } else {
        res.statusCode = 404;
        res.send(`<h3>Usuário ou senha inválidos. <a href="/">Tente novamente</a></h3>`);}
});
app.post('/data', (req,res) => {
    const {usuario} = req.body;
    if(autenticado.includes(usuario)){
        const hora = new Date();
        res.status(200).send(`<h3>São: ${hora.toLocaleString()} horas</h3>`);
    }
    else{
        res.statusCode(403).send('<h3>Ops<h3>');
    }
});
app.listen(3000, () => console.log(`Servidor roteando em http://localhost:3000/`));