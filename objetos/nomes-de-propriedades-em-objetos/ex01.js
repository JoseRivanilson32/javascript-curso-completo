let book = {
    "novo titulo": "JavaScript"
};

/**
Aqui você criou um objeto cuja propriedade tem espaço no nome:
nome da propriedade: "novo titulo"
valor: "JavaScript"
Isso é totalmente válido em JavaScript.

===========================================
Por que usar aspas no nome da propriedade?
===========================================
Em objetos, o nome da propriedade pode ser:
✔ um identificador válido
title
author
year

✔ ou qualquer string
"main title"
"data-publicacao"
"123"
"@info"

👉 Quando o nome não segue as regras de identificadores, ele precisa estar entre aspas.

Espaços não são permitidos em identificadores normais, por isso:
main title ❌
"main title" ✅

===============================
Como acessar essa propriedade?
===============================
book.main title  ❌ erro de sintaxe
Forma correta: notação de colchetes
 */
console.log(book["novo titulo"]); //? JavaScript

/**
Regra:
Se o nome da propriedade tem espaço, símbolo ou começa com número → use colchetes.

======================================
Comparando com propriedades “normais”
======================================
 */
let carro1 = {
  marca: "Honda",
  ano: 2026
};

console.log(carro1.marca);      // ok
console.log(carro1["ano"]);  // também ok

// ? Já com espaço:
let carro2 = {
  marca: "Fiat",
  ano: 2026
};

console.log(carro2["marca"]); // único jeito

/**
=====================================
Quando isso é usado na prática?
=====================================
1️⃣ Dados vindos de APIs
Muitas APIs retornam chaves assim:
 */
let data = {
  "user name": "José",
  "account-status": "active"
};
// ? Você não escolhe esses nomes, só consome.

/**
2️⃣ Arquivos JSON
JSON permite qualquer string como chave:
{
  "main title": "JavaScript",
  "published year": 2024
}
Ao converter para objeto JS, isso permanece igual.

3️⃣ Quando o nome é dinâmico
let prop = "main title";
console.log(book[prop]);
Isso só funciona com colchetes.

===========================
Existe alguma desvantagem?
===========================
Sim, algumas:
-não pode usar notação de ponto
-código fica menos legível
-mais propenso a erro de digitação

Por isso, em código que você controla, prefira:
mainTitle
main_title
mainTitleJs

=======================
Regra profissional 🧠
=======================
Use nomes simples (sem espaço) quando você cria o objeto.
Aceite nomes complexos quando você consome dados externos.

==============
Resumo direto
==============
-"main title" é uma string, não um identificador
-precisa de aspas
-só pode ser acessado com []
-muito comum em JSON e APIs
-evite em objetos criados por você
 */




