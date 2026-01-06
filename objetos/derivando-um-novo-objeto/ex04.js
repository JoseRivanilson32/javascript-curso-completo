/**
===================================================
3️⃣ Quando você aplica o conceito de imutabilidade
===================================================

Muito usado em React, Redux e programação funcional.
 */

const estado = {
    x:25,
    y:14
};
console.log(estado, "estado original");

const novoEstado = {
    x:estado.x+2,
    y:estado.y-1
};
console.log(novoEstado, "Estado atual");

const atualEstado = {
    x:++novoEstado.x,
    y:++novoEstado.y
};
console.log(atualEstado); 
/*
tecnicamente este código:
const atualEstado = {
    x:++novoEstado.x,
    y:++novoEstado.y
};
esta correto, mas se considerarmos o conceito de imultavel ele não esta obedecendo este conceito.

==============================================
Primeiro: o que é “imutabilidade” na prática?
==============================================
Imutabilidade significa:
-não alterar o objeto original
-sempre criar um novo objeto quando algo muda

Isso é uma regra de design, não uma regra da linguagem.

Frameworks modernos dependem disso para funcionar corretamente.
 */

// ? explicações continuam no arquivo "ex05.js"