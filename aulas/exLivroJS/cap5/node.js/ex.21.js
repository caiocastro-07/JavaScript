const prompt = require("prompt-sync")()
const numero = Number(prompt("digite um numero: "))
for (let i = 0; i < 11; i++) {
console.log(`${numero} x ${i} = ${numero * i}`)    
}