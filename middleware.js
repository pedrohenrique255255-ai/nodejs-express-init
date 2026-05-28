// importando a biblioteca do express
const express = require('express');
// criando a aplicação express
const app = express();
//definição da porta
const PORT = 3000;

// middleware para parsear o corpo das requisições como JSON
app.use(express.json ());

// Criando (para a nossa anotação), uma requisição do tipo GET, com a rota ("/produtos") e programando para que, a resposta dessa requisição, seja: res.jason...
app.get("/produtos", (req, res) => {
    res.json({
        mensagem: "middleware ultilizado"
    });
});

// middlware logger
//  nosso middlware irá interpretar a requisição recebida, interpretar a resposta de dentro do servidor e realizar a ação.
// req -> requisição
// res -> resposta
// next -> libera a passagem para a próxima etapa
function logger(req, res, next) {
    // req.method = pega o método da requisição
    // req.url = pega a rota da requisição
    console.log(req.method, req.url);
    next();
};

// aplicando o middlware "logger" em todar as rotas da aplicação
app.use(logger);

// definição da porta 
app.listen(PORT, () => {
    console.log(`http://localhost:${PORT}`);
});