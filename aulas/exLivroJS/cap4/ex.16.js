/**
 * elaborar um programa que reeba um numero e faça ele invertido
 * tem duas formas de fazer isso, usando uma função pronta que acho que ´toResversed()
 * ou fazer um laço de repetição que corre de tras para frente
 * ou tambem transformalo num array
 * ou com divisoes
 */
const prompt = require("prompt-sync")()     // adiciona pacote prompt-sync
const numero = Number(prompt("Número (centena): "))  // lê o número
if (numero < 100 || numero >= 1000) {
    console.log("Erro... deve ser uma centena")
    return
}
const num1 = Math.floor(numero / 100)  // obtém 1º número
const sobra = numero % 100            // o que sobra (dezena)
const num2 = Math.floor(sobra / 10)    // obtém 2º número
const num3 = sobra % 10               // obtém 3º número
console.log(`Invertido: ${num3}${num2}${num1}`) 