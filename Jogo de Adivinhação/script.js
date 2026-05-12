const readline = require('readline-sync');

const NUMERO_SECRETO = 7;
let palpite;
let tentativas = 0;

do {
    palpite = parseInt(readline.question("Adivinhe o numero secreto (1 a 10): "));
    tentativas++;

    if (palpite !== NUMERO SECRETO) {
        console.log("Errou! Tente de novo.");

    }
} while (palpite !== NUMERO SECRETO);

console.log('Parabens! Voce acertou em ${tenativas} tentativas.');