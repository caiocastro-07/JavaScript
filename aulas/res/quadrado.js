function calcula_quadrado(lista) {
    const digitos = lista.toString().split('');
    const quadrados = digitos.map(digitos => Number(digitos) ** 2).join('');

    return Number(quadrados);
}


console.log(calcula_quadrado(2345)); // 4 9 16 25   