function verificaMaiorNumero(array){
    const maior = array.reduce((acc, indice) => Math.max(acc, indice, -Infinity))
    return maior
}

const array = verificaMaiorNumero([1, 83, -3, 2, 4])
console.log(array)

