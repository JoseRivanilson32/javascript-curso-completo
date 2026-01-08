function Produto(nome, preco, estoque, vendidos){
    Object.defineProperty(this, "estoque",{
        enumerable: true, // mostra a chave
        value: estoque, // valor
        writable: false, // pode alterar o valor
        configurable: true // configurável
    });

    Object.defineProperties(this,{
        nome: {
            enumerable: true, // mostra a chave
            value: nome, // valor
            writable: true, // pode alterar o valor
            configurable: true // configurável
        },
        preco: {
            enumerable: true, // mostra a chave
            value: preco, // valor
            writable: true, // pode alterar o valor
            configurable: true // configurável
        },
    })
};
const p1 = new Produto("Camiseta", 20, 200);
console.log(Object.keys(p1));
for(let chave in p1){
    console.log(chave);

};