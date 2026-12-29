const prompt = require("prompt-sync")()
const numero = Number(prompt("digite um numero: "))
let resp = ''

for (let i = 0; i < numero - 1; i++) {
    if (numero % i === 0){
        resp += ', ' + i
        // resultado += ' * ' + nomeFruta;
    }
    
}
console.log(resp)