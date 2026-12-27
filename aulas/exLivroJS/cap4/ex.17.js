const prompt = require("prompt-sync")()

let numero = Number(prompt("digite um numero: "))
if (numero % 2 === 0){
    console.log(`O numero ${numero} é Par!`)
    
} else {
    console.log(`O numero ${numero} é Impar!`)
    
}
