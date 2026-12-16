function cesar(frase, num){
    const alfabeto = 'acdefghijklmnopqrstuvwxyz'
    const alfabetoMai = alfabeto.toUpperCase()
    let resultado = ''

    /*for (let i = 0; i < frase.length; i++) {
        if (alfabeto.includes(frase[i])) {
            const code = frase[i].charCodeAt(0);
            const shifted = (code - 97 - num + 26) % 26 + 97;
            resultado += String.fromCharCode(shifted);
        } else if (alfabetoMai.includes(frase[i])) {
            const code = frase[i].charCodeAt(0);
            const shifted = (code - 65 - num + 26) % 26 + 65;
            resultado += String.fromCharCode(shifted);
        } else {
            resultado += frase[i];
        }
    }*/
    return resultado;   
}

console.log(cesar('caiocastro', 2))
console.log(cesar('amozmlw', 8))

function sherex(frase, deslocamento){
    let codificado = ''
    for (let i = 0; i < frase.length; i++) {
        codificado += DeslocaParaTras(i, deslocamento)
    }
    return codificado
}
console.log(sherex('caiocastro', 2))

function DeslocaParaTras(i, deslocamento){
    return i.charCodeAt()
}