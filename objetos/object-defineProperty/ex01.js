function Produto(nome, preco, estoque, vendidos){
    this.nome = nome;
    this.preco = preco;
   
    Object.defineProperty(this, "estoque",{
        enumerable: true, // mostra a chave
        value: function (){
            return estoque;

        }, // valor
        writable: false, // pode alterar o valor
        configurable: true // configurável
    });

};
const p1 = new Produto("Camiseta", 20, 200);
console.log(Object.keys(p1));
for(let chave in p1){
    console.log(chave);

};