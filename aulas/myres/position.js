function position(posicoes){
    const result = []

    for (let i = 0; i <= posicoes[0]; i++) {
        for (let j = 0; j <= posicoes[1]; j++) {
            result.push([i, j]);
           
        }
    }
    return result
}

console.log(position([2, 2]))