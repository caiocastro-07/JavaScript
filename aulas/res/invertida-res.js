function str_invertida(frase) {
    const wordarray = frase.split(' ');
    const invertida = wordarray.map((word) => {
        const lowerword = word.toLowerCase()
        return lowerword.split('').reverse().join('')
    })

    return invertida.join(' ')
}

console.log(str_invertida('Caio'))