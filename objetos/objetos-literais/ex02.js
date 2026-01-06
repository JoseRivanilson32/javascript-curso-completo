const paciente = {
    nome: 'Rivanilson',
    idade: 33,
    peso: 65.60,
    altura: 1.56,
    imc: function(){
        return this.peso / (this.altura ** 2);
    }
}
let valordoimc = paciente.imc();
let valorAtualizado = valordoimc.toFixed();
console.log(valorAtualizado);