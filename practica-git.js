"use strict"
const numeros = [47, 92, 15, 68, 34, 81, 23, 56, 7, 99, 42, 73, 11, 88, 64, 29, 75, 38, 51, 19]

function numeroMayor(lista) {
    let total = lista[0];
    for (let cadaNumero of lista) {
        if (cadaNumero > total) {
            total = cadaNumero;
        }
    }
    return total;
}

let resultado = numeroMayor(numeros);
console.log(resultado);