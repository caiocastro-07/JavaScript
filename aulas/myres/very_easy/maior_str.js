function maior_str(frase) {
    var maior = frase[0].charCodeAt() // charCodeAt transforma letra em numero

    for (let i = 0; i < frase.length; i ++) {
        if (frase[i].charCodeAt() > maior) {
            maior = frase[i].charCodeAt()
        }
    }

    return String.fromCharCode(maior) // String.fromCharCode transforma numero em letra
    
}

console.log(maior_str('hello'))
console.log(maior_str('world'))