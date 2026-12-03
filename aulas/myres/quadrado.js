function calcula_quadrado(lista) {
    const numeros_separados = String(lista).split("").map(Number); // o map converte cada string em numero
    const quadrados = [];

    for (let i = 0; i < numeros_separados.length; i++) {
        const quad = numeros_separados[i] * numeros_separados[i];
        quadrados.push(quad);
    }

    for (let j = 0; j < quadrados.length; j++) {
        process.stdout.write(quadrados[j] + " ");
    }
}

calcula_quadrado(2345); // 4 9 16 25   