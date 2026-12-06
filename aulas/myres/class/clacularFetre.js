// nesse exercicio vamos usar static
class calcularFrete{
    static calcularPotKm(distancia){
        return distancia * 2
    }

    static verificaFreteGratis(valor){
        valor >= 200 ? console.log("Voce tem frete Gratis!")  : console.log("Faltam " + (200 - valor) + " para ganhar frete gratis!")
    }
}

const valorFrete = calcularFrete.calcularPotKm(15)

console.log("Valor do frete: R$" + valorFrete)
calcularFrete.verificaFreteGratis(150)
calcularFrete.verificaFreteGratis(250)