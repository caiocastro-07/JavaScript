const prompt = require("prompt-sync")() // adiciona o pacote prompt-sync
const pessoas = Number(prompt('numero de pessoas: '))
const peixes = Number(prompt('numero de peixes: '))
let pagar
if (peixes <= pessoas){
    pagar = pessoas * 20
}else {
    pagar = (pessoas * 20) + (peixes * 12)
}
console.log(pagar)
