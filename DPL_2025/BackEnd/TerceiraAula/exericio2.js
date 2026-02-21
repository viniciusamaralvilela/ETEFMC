const express = require('express');
const app = express();
app.use(express.json());

app.get('/home', (req, res) => res.send('<h1>Home</h1>'));
app.post('/login2', (req, res) => {
    const {usuario, senha} = req.body;
    if (usuario == 'vinicius' && senha == '1234'){
        res.statusCode = 200;
    }
    else{
        res.statusCode = 404;
    }

});
app.post('/idade', (req, res) => {
    var ano = req.body.ano; //body é a mensagem do post
    const idade = 2025 - ano;
    res.json({msg: 'Sua idade:', idade: idade})
});

app.listen(3000, () => console.log('Rodando na porta 3000'));
