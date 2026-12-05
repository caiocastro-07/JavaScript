function main (valor) {
    const valores = {
        '500' : 0,  // é uma lista quw atribui valores a cada nota, e o valor inicial é 0
        '100' : 0,
        '50' : 0,
        '20' : 0,
        '10' : 0,
        '5' : 0,
        '1': 0,
    }

    let res = valor;

    valores['500'] = Math.floor(res /500);
    res -= 500 * Math.floor(res /500)

    valores['100'] = Math.floor(res /100);
    res -= 100 * Math.floor(res /100)

    valores['50'] = Math.floor(res /50);
    res -= 50 * Math.floor(res /50)

    valores['20'] = Math.floor(res /20);
    res -= 20 * Math.floor(res /20)

    valores['10'] = Math.floor(res /10);
    res -= 10 * Math.floor(res /10)

    valores['5'] = Math.floor(res /5);
    res -= 5 * Math.floor(res /5)

    valores['1'] = Math.floor(res /1);
    res -= 1 * Math.floor(res /1)

    return valores
}

console.log(main(478))
console.log(main(50492))
console.log(main(4))