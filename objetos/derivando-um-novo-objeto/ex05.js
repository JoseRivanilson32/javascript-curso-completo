/*
========================================================
4️⃣ Quando você precisa criar variações de um mesmo dado
========================================================
Exemplo prático:
 */

let produto = {
    nome: "Teclado",
    preco: 100
};

let produtoComDesconto = {
    nome: produto.nome,
    desconto:produto.preco * 0.9
};
console.log("Preço do produto sem desconto:", produto.preco);
console.log("Preço do produto com desconto:", produtoComDesconto.desconto);

/*
Você mantém:
-o original
-a versão modificada
Sem misturar responsabilidades.
 */
//? explicação no proximo arquivo "ex06.js".