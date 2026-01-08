function Produto(nome, preco, estoque, vendidos){
    this.nome = nome;
    this.preco = preco;
   
    Object.defineProperty(this, "estoque",{
        enumerable: true, // mostra a chave
        configurable: true, // configurável
        get: function (){
            return estoque;
        },
        set: function(valor){
            console.log(valor);
        }
    });

};
const p1 = new Produto("Camiseta", 20, 200);
console.log(p1);
console.log(p1.estoque);