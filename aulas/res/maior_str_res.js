function maior_str(frase) {
    const stringMaior = frase.toLowerCase().split('').sort(); // a função sort ja sabe automaticamente qual a maior letra
    return stringMaior[stringMaior.length - 1];

}

console.log(maior_str('ayla'));