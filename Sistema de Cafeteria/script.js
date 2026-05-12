const readline = require('readline-sync');

let totalPedido = 0;
let opcao;

do {
    console.log("\n--- MENU CAFETERIA ---");
    console.log("1 - Café Expresso (R$ 5.00)");
    console.log("2 - Cappucino (R$ 7,00)");
    console.log("3 - Pão de Queijo (R$ 4,00)");
    console.log("0 - Finalizar Pedido");

    opcao = parseInt(readline.question("Escolha uma opcao: "));

    switch (opcao) {
        case 1:
            totalPedido += 5;
            console.log("Item adicionado: Café Expresso");
            break;
        case 2:
            totalPedido += 7;
            console.log("Item adicionado: Cappuccino");
            break;
        case 3: 
            totalPedido += 4;
            console.log("Item adicionado: Pão de queijo");
            break;
        case 0:
            console.log("Processando pedido...");
            break;
        default:
            console.log("Opção iválida") ;
            break;
    }   
} while (opcao !== 0);