/*
Esse exemplo é clássico para entender uma regra importante dos objetos em JavaScript: palavras reservadas podem ser usadas como propriedades.

for: "usuario"
O que está acontecendo aqui?
Dentro de um objeto:
 */

let usuario = {
  for: "João Felipe"
};
console.log(usuario);
/*
-for é palavra reservada do JavaScript
-normalmente você não pode usar for como nome de variável
-MAS em objetos, ela pode ser usada como nome de propriedade

👉 Em objetos, for é apenas uma chave, não uma instrução da linguagem.
 */

/**
============================
Por que isso é permitido?
============================
Porque o JavaScript trata propriedades de objetos como strings internamente.
Esses dois exemplos são equivalentes:
 */
let obj1 = { for: "Rivanilson Soares" };
let obj2 = { "for": "Davi" };

/**
Ou seja:
for aqui não é o for do laço
é só uma string usada como chave

===============================
Como acessar essa propriedade?
===============================
✔ Notação de ponto (funciona)
 */
console.log(obj1.for); //? "Rivanilson Soares"

/**
Por quê?
-for é uma palavra reservada
-mas é um identificador válido
-então o JavaScript permite a notação de ponto

✔ Notação de colchetes (sempre funciona)
 */
console.log(obj2["for"]); //? "Davi"
/**
Essa forma é 100% segura, inclusive quando:
-o nome vem de variável
-vem de API
-tem símbolos ou espaços

========================================
Comparando com casos que NÃO funcionam
========================================

❌ isso é inválido:
let for = "teste";
❌ isso dá erro:
function teste(for) {}
✔ mas isso é válido:
let obj = { for: 123 };
📌 Contexto importa.

=================================
Quando você verá isso na prática?
=================================
1️⃣ JSON e APIs
{
  "for": "all audiences",
  "rating": "G"
}
Você apenas consome — não escolhe o nome.
2️⃣ Configurações e metadados
let config = {
  for: "production",
  env: "server"
};
=========================
Boa prática profissional
=========================
Mesmo sendo permitido:
for: "Rivanilson Soares"
👉 Evite usar palavras reservadas quando você controla o código.

audience: "all audiences"
targetAudience: "all audiences"
Mais legível, menos confusão.

=================
Regra de ouro 🧠
=================
Em objetos JavaScript:
-palavras reservadas podem ser propriedades
-não podem ser variáveis, funções ou parâmetros
-colchetes sempre funcionam
-ponto funciona se for identificador válido

==============
Resumo rápido
==============
-for é palavra reservada
-em objetos vira apenas uma chave
-{ for: "..." } é válido
-obj.for funciona
-obj["for"] é a forma mais segura

 */

