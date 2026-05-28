// importa a biblioteca express
const express = require('express');

// cria a aplicação express
const app = express();

// definição da porta do servidor 
const PORT = 3000;

// middlware nativo do express para interpretar  JSON
app.use(express.json ());

// middlware de logger
function logger(req, res, next){
    // Exibe o método e a url acessada
    console.log(req.method, req.url);
    next(); // continua a execução
};
app.use(logger); // aplica o middlware em todas as rotas

// Middlware de validação de senha
function veriFicarAcesso(req, res, next){
    // const senha irá armazenar o valor da chave "senha", que será pasado através da url da requisição
    // Lembrando: query paramettrs (/adimin=...)
    const senha = req.query.body;
    if(senha==="1234"){
        // com a senha correta, podemos ir para o proximo passo
        next(); // continua a execução
    } else {
        // senão, o acesso será negado já com a verificção do middlware, retornando o acesso negado devido a senha incorreta
        res.statusCode(403).json({
            mensagem: "Acesso negado"
        });
    };
};

// Array de produtos (produtos em memória)
let produtos = [
    { id:1, nome: "notbook", preco: 3000},
    { id:2, nome: "celular", preco: 1500}
];

// Rota inicial ( método get + rota "/")
app.get("/", (req, res) => {
    res.send("servidor funcionando");
});

// rota de exebição de produtos (método get + rota "/produtos")
app.get("/produtos", (req, res) => {
    res.json({
        produtos: produtos
    });
}); 

// busca produtos atraves do id (método get + rota "/produto:id")
// da requisição como: / produtos/1 (sendo o produto cujo id = 1)
app.get("/produtos/:id", (req, res) => {
    const id = req.params.id;
    // Assim que o produto dor localizado, retorna mensgem e o  produto 
    res.json({
        mensagem: "produto encontrado",
        // produtos = array de produtos
        // [] = com os colchetes, posso passar a posição
        // se o id do produto é 1, a posição  dele no array e 0 (zero)
        // então precisamos passar como [id-1]
        produto:produtos[id-1]
    });
});

// cadastro de novo produto
app.post("/produtos", (req, res) => {
    // A const novoProduto ira receber todo o conteúdo do corpo da requisição (body)
    const novoProduto = req.body;
    // .push é um método do javaScript para incluir novas informações dentro do meu array, no nosso contexto sendo array de produtos, então: produtos.push(o novo produto)
    produtos.push(novoProduto);

    // resposta do servidor ao realiza o cadastro, exibindo uma menssagem de confirmação e exbindo os dados do produto novo
    res.json({
        mensagem: "produtro cadastrado com sucesso",
        produto: novoProduto
    });
});

// Atualização de produtos existentes (método put + rota "/produtos")
app.put("/produtos", (req, res) => {
    const dadosAtualizados = req.body;
    produtos = produtos.map(produto => {
        if(produto.id === dadosAtualizados.id){
            return {
                ...produto,
                preco: dadosAtualizados.preco
            };
        }
        return produto;
    });
    res.json({
        produto:produtos
    });
});