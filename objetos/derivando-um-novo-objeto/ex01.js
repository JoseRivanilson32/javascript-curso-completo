let point = {
    x:2,
    y:5
};
console.log(point);

let p1 = {
    x: point.x + 2,
    y: point.y + 3
};

console.log(p1);
//? Aqui não é só “criar um objeto”. Você está derivando um novo objeto a partir de outro.

/*
========================================
O que realmente está acontecendo aqui?
========================================

-point já existe (objeto original)
-p2 é um novo objeto
-Ele copia alguns valores de point
-E transforma os dois valores (x + 2 e y + 3)

👉 Isso é muito importante:
p2 não depende mais de point depois de criado.
 */

// ? segue mais explicações no arquivo "ex02.js"
