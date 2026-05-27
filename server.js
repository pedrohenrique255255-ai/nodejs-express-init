// Antes de iniciar a criação do servidor com node.js e Express, precissamos inicializar o  NPM: NPM init -y
// Após, precisamos intstalar o Express: npm install express
// NPM install express (no terminal)

// Express -> framework para node.js que facilita a criação de servidores e APIS.

// importa a biblioteca Express dentro do projeto
const express = require("express");

// cria a aplicação Express (assim teremos acesso aos recursos do framework)
const app = express();

// Define a porta onde o servidor será executado
const PORT = 3000;

// middlerware proprio do express que permite a aplicação entender dados enviados em formato JSON (principalmente nas requisições do tipo POST e PUT)
app.use(express.json());

// criando um endpoint (ponto de acesso ao servidor/API)
// app -> aplicação express
// .get -> método http
// "/" -> rota/caminho

app.get("/", (req, res) => {
    // Envia uma resposta simples para o navegador
    res.send("servidor Express funcionando");
});



// metodos get + porta de produtos para listar produtos específicos
app.get("/produtos", (req, res) =>{
    res.json([
        {id:1, nome: "notbook", preco: 70000},
        {id:2, nome: "garrafa", preco: 3000},
    ]);    
});

// parâmetros da porta (acessar um item expecífico)
app.get("/produtos/:id", (req,res) => {
    // re.params captura os parâmetos enviados pela URL
    // neste caso, queremos o parÂmetro pelo ID
    const id = req.params.id

    // resposta
    res.json({
        mensagem: "produto encontrado",
        id: id
    })
})


// método get + porta de usuários para listar usuários cadastrados
app.get("/usuarios", (req,res) => {
    res.json([
        {id:1, nome: "Ana"},
        {id:2, nome: "pedro"},
    ]);
});

// MÉTODO post + rota de produtos
app.post("/produtos", (req, res) => {
    const novoProduto = req.body;

    res.json({
        mensagem: "produto cadastrado com sucesso",
        produto: novoProduto
    });
})

// método put + rota de produtos
app.put("/produtos", (req, res) => {
    const dadosAtualizados = req.body;

    res.json({
        mensagem: "produto atualizado",
        dados: dadosAtualizados
    });
});

// método delete + rota de produtos
app.delete("/produtos/:id", (req, res) => {
    const id = req.params.id;
    res.json({
        mensagem: "produto removido com sucesso"    
    });
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
