function str_invertida(frase) {
    var frase_invert = ''

    for (let i = frase.length - 1; i >= 0; i--) {
        frase_invert += frase[i]
    }

    return frase_invert
}

console.log(str_invertida('caio'))
console.log(str_invertida("caio alves castro"))