function verifica(senha_sem_ultimo_digito) {
    // Soma dos dígitos em posições pares (0, 2, 4, ...)
    const step1 = senha_sem_ultimo_digito.reduce((acc, curr, index) => {
        return index % 2 === 0 ? acc + curr : acc;
    }, 0);

    // Soma dos dígitos em posições ímpares (1, 3, 5, ...)
    const step2 = senha_sem_ultimo_digito.reduce((acc, curr, index) => {
        return index % 2 !== 0 ? acc + curr : acc;
    }, 0);

    // Combina: step1 * 3 + step2
    const step3 = step1 * 3 + step2;

    return step3 % 10 !== 0 ? 10 - step3 % 10 : 0;
}   



function main (senha){
    const senha_array = senha.toString().split('').map(Number)

    const senha_sem_ultimo_digito = senha_array.slice(0, -1);

    const pares = verifica(senha_sem_ultimo_digito)
}

console.log(main(547020743789))