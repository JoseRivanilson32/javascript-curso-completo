/*
======================================================
3️⃣ Quando você não controla totalmente a estrutura
======================================================
Exemplo: dados vindos de uma API, leitura de arquivo, resposta do servidor.
 */

let resposta = {};

if (sucesso) {
  resposta.status = 200;
  resposta.dados = dadosRecebidos;
} else {
  resposta.status = 500;
  resposta.erro = "Erro interno";
}

//? O formato final do objeto depende do fluxo do programa.

//? veja a continuação no arquivo "ex04.js".