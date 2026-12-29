const promtp = require("prompt-sync")()

const quantidadeDeErros = []
let vidas = 6
const numeroCerto = Math.floor(Math.random() * 100 ) + 1
while (vidas > 0){
    
    const numero = Number(promtp("descubra um numero de 1 - 100: "))
    if (numero < 1 || numero > 100){
        console.log("numeor invalido! digite um nuemro de 1 - 100!")
        vidas++
    } else {
        if (numero === numeroCerto){
        console.log("Parabanes! você acertou o numero certo! (", numeroCerto, ")")
        console.log("numero de tentativas: ", quantidadeDeErros.length)
        console.log("numeros tentados: ", quantidadeDeErros)
        console.log("Vidas Restantes: ", vidas)
        break
    } else {
        quantidadeDeErros.push(numero)
        if (numero > numeroCerto){
            console.log("Numero incorreto! O numero certo é menor!")
        } else {
            console.log("Numero incorreto! O numero certo é maior!")
        }
    }
    }
    
    vidas--
    if (vidas === 0){
        console.log("Numero não encontrado! Game Over! \nNumero certo: ", numeroCerto)
    }


}