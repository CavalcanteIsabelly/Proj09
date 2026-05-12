const readline = require('readline-sync');

let somaTotal = 0;
let continuar;

do{
    let nu,ero = parseInt(readline.question("Digite um numero inteiro:"));

    if (!isNaN(numero)) {
        soma total += numero;
    } else {
        console.log("Por favor, digite um numero valido.");
    }

    continuar = readline.question("Deseja inserir outro numero? (s/n): ")toLowerCase();
} while (continuar === 's');

console.log('Soma total: ${somaTotal}');
