const readline = require('readline-sync');

let nomeProduto;

do {
    nomeProduto = readline.question("Digite o nome do produto (minimo e caracteres): ");

    if (nomeProduto.length < 3) {
        console.log("Nome invalido. O produto deve ter no mínimo3 caracteres.");
    }
} while (nomeProduto.length < 3;

    console;log('Produto "${nomeProduto}" cadastrado com sucesso!'));