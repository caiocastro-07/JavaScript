const prompt = require("prompt-sync")()
const chinchila = Number(prompt("Digite a quantidade inicial de chinchilas: "))
const anos = Number(prompt("Digite até que ano: "))
let num = chinchila
for (let i = 0; i < anos; i++) {
    console.log(`${i + 1}° ano: ${num} Chinchilas.`)
    num    = num  * 3
}