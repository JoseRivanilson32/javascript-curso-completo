/**
 =================================================================
 2️⃣ Quando você trabalha com coordenadas, gráficos, jogos, mapas
  =================================================================

  Esse padrão é muito comum.
 */

  function moverPraCima (ponto){
    return{
        x: ponto.x,
        y: ponto.y*3
    };
  }
let valor = {
    x: 354,
    y: 456
};

let novo = moverPraCima(valor);
console.log(novo);

//? 👉 Jogos, canvas, SVG, mapas, interfaces gráficas… todos usam isso.

//? Explicação continua no arquivo "ex04.js".
