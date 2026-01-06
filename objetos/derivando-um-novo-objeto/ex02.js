/**
 ====================================
 Quando você vai precisar usar isso?
 ====================================

 1️⃣ Quando você NÃO quer alterar o objeto original

 Isso é uma regra de ouro em código bem escrito.
 */

 let point = {
    x: 10,
    y: 20
 };
 

 //? Criar um novo ponto acima do original
 let p2 = {
    x:point.x,
    y:point.y + 1
 };
 console.log(p2);

 let p3 = {
    x:p2.x*2,
    y:p2.y*2

 };
 console.log(p3);

 /*
✔ point continua igual
✔ p2 é uma nova versão
Isso evita efeitos colaterais, bugs difíceis e comportamentos inesperados.
  */

//? Isso evita efeitos colaterais, bugs difíceis e comportamentos inesperados.

//? A explicação continua no arquivo "ex03.js"