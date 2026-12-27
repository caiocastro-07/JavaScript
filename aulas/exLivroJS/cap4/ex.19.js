const prompt = require("prompt-sync")()
const valor = Number(prompt("Digite um valor: "))

const msg = calcularTempo(valor)
console.log(msg)

function calcularTempo(v){
    if (v < 1){
        return "saldo insuficente, minimo necessario - R$1,00"
    } else if ( v >= 1 && v < 1.75){
        return `Tempo: 30 minutos \nTroco: ${(v - Math.floor(v)).toFixed(2)}`
    } else if (v >= 1.75 && v < 3 ){
        return `Tempo: 60 minutos \nTroco: ${(v - Math.floor(v)).toFixed(2)}`
    } else {
        return `Tempo: 120 minutos (maximo) \nTroco:  ${(v - 3)}`
    }
}