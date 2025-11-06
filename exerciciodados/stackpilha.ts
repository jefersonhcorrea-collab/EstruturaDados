import readline from "readline-sync";
import { Stack } from "./stack";

const pilha = new Stack<string>();
let opcao: number = -1;

while (opcao !== 0){
    console.log("Menu");
    console.log("1 - Adicionar livro na pilha");
    console.log("2 - Listar todos os livros");
    console.log("3 - Retirar livro da pilha");
    console.log("0 - Sair");
    
    console.log("\n\nEntre com a opcao desejada: ");

    opcao = readline.questionInt("\nDigite uma opcao: ");

    switch (opcao){
        case 1:
            const nome = readline.question("\nDigite o nome do livro: ");
            pilha.push(nome);
            pilha.printStack();
            console.log("Livro adicionado!\n");
            break;

        case 2:
            console.log("\nLista de livros na pilha: ");
            pilha.printStack();
            break;
        
        case 3:
            if (pilha.isEmpty()){
                console.log("\nA pilha esta vazia!\n");
            }else{
                pilha.pop();
                pilha.printStack();
                console.log("Um livro foi retirado da pilha!\n");
            }
            break;
        
        case 0:
            console.log("\nPrograma finalizado!\n");
            break;
       }
}