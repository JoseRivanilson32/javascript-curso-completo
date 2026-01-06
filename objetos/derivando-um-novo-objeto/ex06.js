/**
======================================================
5️⃣ Quando você quer deixar a intenção do código clara
======================================================

Esse código:
point.y += 1;
Não deixa claro por quê.
Esse:
let p2 = { x: point.x, y: point.y + 1 };
Deixa explícito:
“Estou criando outro ponto, não mexendo no original.”
Código bom é código que explica a intenção.

===============================
Evolução natural desse padrão
===============================
Mais adiante você verá isso assim:
 */
let point = {x:2, y:2};
let p2 = { ...point, y: point.y + 1 };
console.log(p2);

// ? ou em função:

const mover = (p, dy) => ({ ...p, y: p.y + dy });

// ? Mas entender a forma “manual” (como no seu exemplo) é essencial para dominar o conceito.

/**
 =============================
 Resumo direto (guarde isso):
 =============================
Você usa esse tipo de objeto quando:
✔ precisa de um novo objeto baseado em outro
✔ não quer alterar o original
✔ está trabalhando com estados, posições, versões
✔ quer evitar efeitos colaterais
✔ trabalha com React, jogos, gráficos, APIs
 */
