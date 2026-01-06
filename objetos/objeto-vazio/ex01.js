/* =====================================================
   Por que criar um objeto vazio ({})?
   =====================================================

   Criar um objeto vazio significa:

   "Eu ainda não sei quais dados esse objeto terá,
    mas sei que vou precisar armazenar coisas nele depois."

   Em JavaScript, objetos são estruturas dinâmicas.
   Você pode começar com um objeto completamente vazio
   e ir construindo ele ao longo do código.
*/

let empty = {};

/*
   Neste momento:
   - o objeto existe
   - não possui propriedades
   - está pronto para receber dados
*/

/* =====================================================
   Quando isso faz sentido na prática?
   =====================================================

   1️⃣ Quando os dados só existirão depois (entrada do usuário), Exemplo clássico:
   como em formulários, prompts, APIs ou banco de dados.
*/

let usuario = {};

usuario.nome = prompt("Digite seu nome:");
usuario.idade = Number(prompt("Digite sua idade:"));
usuario.logado = true;

console.log(usuario);

// ? Por que não declarar tudo antes?
// ? Porque os valores só existem em tempo de execução.
// ? veja a continuação no arquivo "ex02.js".
