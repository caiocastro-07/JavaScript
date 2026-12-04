function main(numero){
    if (numero < 10){
        return 0
    }
    const digits = numero.toString().split('')

    const produtos = digits.reduce((acum, valorAtual) => acum * valorAtual, 1)

    return 1 + main(produtos)
}


console.log(main(539))
console.log(main(7169))