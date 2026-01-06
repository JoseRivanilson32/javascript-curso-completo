/*
===================================================
2️⃣ Quando você vai montar o objeto passo a passo
===================================================

Muito comum em lógica de programação e projetos reais.
 */

let pedido = {};
pedido.id = 2845644;
pedido.produto = "Notebook";
pedido.preco = 5800;
pedido.frete = 200;
pedido.calcular = function (){
    return this.preco + this.frete;
};
console.log(pedido.calcular());

//? Aqui o objeto começa vazio e vai sendo construído dinamicamente.

//? Veja a continuação do exercicio no arquivo "ex03.js".