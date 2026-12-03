function calcular_media(numeros){
 const sum = numeros.reduce((accum, num) => accum + num, 0)

 return sum / numeros.length
}

console.log(calcular_media([10, 9, 8, 9, 10, 10]))