/**
 * Elaborar um programa que adicione números a um vetor. O programa
deve impedir a inclusão de números repetidos. Exibir a lista de números a
cada inclusão. Ao clicar no botão Verificar Ordem, o programa deve
analisar o conteúdo do vetor e informar se os números estão ou não em
ordem crescente. A Figura 6.15 demonstra um exemplo de execução do
programa.

 */

const prompt = require("prompt-sync")()
const numeros = []
do {
    console.log("digite S para sair.\nDgite 'mostar' para mostrar a sequencia")
    
    const num = prompt("DIGITE UM NUMERO: ")
    numeros.push(Number(num))

    if (num === "S" || num === "s"){
        break
    } else if(num === "mostrar"){
        const msg = crescente(numeros)
    if (msg === true){
        console.log("A sequencia é crescente!")
        console.log(numeros.join(", "))
    }else {
        console.log("infelizmente a sequencia não é mais crescente.")
        console.log(numeros.join(", "))
    }
    }
    
    

    function crescente(numeros){
        return numeros.every((val, i) => i === 0 || val > numeros[i - 1])
    }
}while(true)