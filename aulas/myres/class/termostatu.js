// nesse exercicio vamos aprender sobre get e set
class termostato {
    #temperatura = 20
    get temperatura() {
        return this.#temperatura +  "C"
    }
    set temperatura(novaTemperatura) {
        if (novaTemperatura >= 16 && novaTemperatura <= 30 ){
            this.#temperatura = novaTemperatura
            console.log("Temperatura ajustada para: " + novaTemperatura)
        } else {
            console.log("Numero invalido! esocolha uma temperatura entre 16 e 30")
        }
    }
}

const arCondicionado = new termostato()

console.log(arCondicionado.temperatura)
arCondicionado.temperatura = 40
console.log(arCondicionado.temperatura)
arCondicionado.temperatura = 19
console.log(arCondicionado.temperatura)