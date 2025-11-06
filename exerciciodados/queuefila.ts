import readline from "readline-sync";
import { Queue } from "./queue";

const fila = new Queue<string>();

let opcao: number;

do{
    console.log("Menu");
    console.log("1 - Adicionar cliente na fila");
    console.log("2 - Listar todos os clientes");
    console.log("3 - Retirar cliente da fila");
    console.log("0 - Sair");

    console.log("\nEntre com a opcao deseja: ");
    opcao = readline.questionInt("Digite uma opcao: ");

    switch(opcao){
        case 1:
            const nome = readline.question("\nDigite o nome do cliente:");
            fila.enqueue(nome);
            fila.printQueue();
            console.log("Cliente adicionado!\n");
            break;

        case 2:
            console.log("\nLista de clientes na fila:");
            fila.printQueue();
            break;
        
        case 3:
            if(fila.isEmpty()){
                console.log("\nA fila esta vazia!");
            }else{
                fila.dequeue();
                fila.printQueue();
                console.log("O cliente foi chamado!\n");
            }
            break;

        case 0:
            console.log("\nPrograma finalizado!\n");
        
        }
    } while (opcao !==0);





