function calculaMultiplicativa(arrayNumberString){
    
    let vezes = 0;
    while (arrayNumberString.length > 1) {
        let resultado = 1;
        for (let i = 0; i < arrayNumberString.length; i++) {
            resultado *= parseInt(arrayNumberString[i]);
            
        }
        arrayNumberString = resultado.toString().split('');
        vezes += 1;
    }
    return vezes;
}



function main(numero) {
    const arrayNumberString = numero.toString().split('');
    return calculaMultiplicativa(arrayNumberString);
}


console.log(main(539))
console.log(main(999))
console.log(main(7))
console.log(main(7169))