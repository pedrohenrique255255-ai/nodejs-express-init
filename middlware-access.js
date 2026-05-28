// middlware de acesso
// ele será usado para fazer uma autenticação

// importando a biblioteca express
const express = require('express');
// criando a aplicação
const app = express();
// definição da porta
const PORT = 3000;
// middlware nativo para interpretar JSON
app.use(express.json ()); 

function veriFicarAcesso(req, res, next) {
    const autorizado = false; // simulaçao de acesso
    // true: acesso liberado
    // false: acesso negado
    if(autorizado){
        next(); // estando autorizado, pode prosseguir
    } else {
        // se não estiver autorizado, o acesso estará negado
        res.status(403).json({
            mensagem: "Acesso negado"
        });
    }
}
// incluindo o middlware para requisição do tipo GET, para a porta "/admin"
app.get("/adimin", veriFicarAcesso, (req, res) => {
    res.json({
        mensagem: "Área administrativa acessada!"
    });
});

// define a porta
app.listen(PORT, () => {
    console.log(`http://localhost:${PORT}`);
});