/*
==================================================
4️⃣ Para evitar valores “lixo” ou desnecessários
==================================================
Comparando:
 */

//? ❌ ruim: propriedades que talvez nem sejam usadas
let produto1 = {
  nome: "",
  preco: 0,
  estoque: 0
};

//? ✅ melhor: só adiciona o que for necessário
let produto2 = {};

if (temNome) produto2.nome = "Mouse";
if (temPreco) produto2.preco = 80;

//? Isso deixa o código mais limpo e semântico.
//? mais exemplos no arquivo "ex05.js".