function calcular_media(numeros){
    let soma = 0

    for(let i = 0; i < numeros.length; i++) {
        soma += numeros[i]
        
    }

    let media = soma / numeros.length

    return media
}

console.log(calcular_media([10, 9, 8, 9, 10, 10]))