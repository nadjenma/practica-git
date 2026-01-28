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

let resultado1 = numeroMayor(numeros);
console.log(resultado1);

function numeroMenor(lista) {
    let total = lista[0];

    for (let cadaNumero of lista) {
        if (cadaNumero < total) {
            total = cadaNumero;
        }
    }

    return total;
}

let resultado2 = numeroMenor(numeros);
console.log(resultado2);

function numeroMedio(lista) {
    let media = 0;

    for (let cadaNumero of lista) {
        media += cadaNumero
    }

    media /= lista.length;

    let total = lista[0];
    let diferenciaMenor = Math.abs(lista[0] - media);

    for (let cadaNumero of lista) {
        let diferencia = Math.abs(cadaNumero - media);
        if (diferencia < diferenciaMenor) {
            diferenciaMenor = diferencia;
            total = cadaNumero;
        }
    }

    return total;
}

let resultado3 = numeroMedio(numeros);
console.log(resultado3);