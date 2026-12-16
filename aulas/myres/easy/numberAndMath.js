const numero = Math.random() * (1 - 100) + 100
console.log('Raiz Quadrada: ', numero ** 0.5)
console.log("O numero é inteiro: ", Number.isInteger(numero) === true ? "sim" : "Nao")
console.log("É NaN: ", Number.isNaN(numero)  === true ? "sim" : "Nao")
console.log("Arredondado para baixo: ", Math.floor(numero))
console.log("Arredondado para cima: ", Math.ceil(numero))
console.log("numero com casa decimais: ", numero.toFixed(2)
)