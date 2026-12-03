function reverso(lista) {
    var reversa = []

    for (let i = lista.length - 1; i >= 0; i--) {
        reversa.push(lista[i])
    }
    return reversa
}

function lista_limpa(reversa) {
    for (let i = 0; i < reversa.length; i++) {
        process.stdout.write(reversa[i])
    }
}

lista_limpa(reverso(['World', 'Hello',]))