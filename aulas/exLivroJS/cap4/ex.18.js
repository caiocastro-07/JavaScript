const prompt = require("prompt-sync")()
const velocidadePermitida = Number(prompt("digite a velicidade permitida na via: "))
const velocidade = Number(prompt("digite a velocidade do veiculo: "))
const msg = verificaVelocidade(velocidade, velocidadePermitida)
console.log(msg)

function verificaVelocidade(v, vp){
    return v <= vp ? "Sem multa" : v > vp && v <= (vp + (vp * 0.20)) ? "multa leve" : "multa grave!"
    // se velocidade for menor que a permitida, sem multa, se nao se for maior que a permitida e menor que 20%
    //multa leve, senao multa grave
}