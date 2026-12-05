function cesar(frase, deslocamento){
    const alfabeto = 'abcdefghijklmnopqrstuvwxyz';
    const alfabetoMaiusculo = alfabeto.toUpperCase();
    let resultado = '';

    for (let i = 0; i < frase.length; i++) {
        if (alfabeto.includes(frase[i])) {
            resultado += alfabeto[(alfabeto.indexOf(frase[i]) + deslocamento) % 26];
        } else if (alfabetoMaiusculo.includes(frase[i])) {
            resultado += alfabetoMaiusculo[(alfabetoMaiusculo.indexOf(frase[i]) + deslocamento) % 26];
        }

    }
    return resultado;
}


console.log(cesar('dsondie', 3))
console.log(cesar('DSONDIEsiwnd', 6))