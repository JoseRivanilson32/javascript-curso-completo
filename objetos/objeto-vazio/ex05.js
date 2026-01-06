/*
=================================================
5️⃣ Padrão comum em Node.js, React e TypeScript
=================================================
Você vai ver isso o tempo todo:
 */

const config = {};
config.host = "localhost";
config.port = 3000;
 //? ou:
let state = {};
//? Começar vazio é normal em aplicações reais, não é coisa de iniciante.

/*
===================================
Conceito importante (guarda isso):
===================================
Em JavaScript, objetos não são “caixas fechadas”, são estruturas vivas, que podem crescer, mudar e se adaptar durante a execução do programa.

============
Resumindo
============
Você cria um objeto vazio quando:
✔ os dados ainda não existem
✔ a estrutura será montada depois
✔ o fluxo do programa define as propriedades
✔ você quer mais flexibilidade
✔ está trabalhando com entradas dinâmicas (usuário, API, backend)
 */


