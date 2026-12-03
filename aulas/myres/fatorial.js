function fatorial(numero){
    
    if (numero < 0) return "fatorial não encontrado";
    let resultado = 1;
    for (let i = 2; i <= numero; i++){
        resultado *= i;

    }
    return resultado
}
console.log(fatorial(5))
console.log(fatorial(6))