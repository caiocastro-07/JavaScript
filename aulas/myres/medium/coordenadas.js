class Coordenadas{
    constructor(cordenadas){
        this.cordenadas = cordenadas
        this.estacao = this.verificaEstacao(this.cordenadas)
        this.distancia =  this.verificarDistancia(this.cordenadas)
    }

verificaEstacao() {
    let estacao = '';
    const c = this.cordenadas
    switch (true) {
        case c[0] > 0 && c[1] > 0 && c[2] > 0:
            estacao = "Alfa";
            break;
        case c[0] > 0 && c[1] > 0 && c[2] < 0:
            estacao = "Beta";
            break;
        case c[0] > 0 && c[1] < 0 && c[2] > 0:
            estacao = "Gama";
            break;
        case c[0] > 0 && c[1] < 0 && c[2] < 0:
            estacao = "Delta";
            break;
        case c[0] < 0 && c[1] > 0 && c[2] > 0:
            estacao = "Epsilon";
            break;
        case c[0] < 0 && c[1] > 0 && c[2] < 0:
            estacao = "zeta";
            break;
        case c[0] < 0 && c[1] < 0 && c[2] > 0:
            estacao = "Sigma";
            break;
        case c[0] < 0 && c[1] < 0 && c[2] < 0:
            estacao = "Omega";
            break;
    }
    return estacao;
}   
    verificarDistancia(){
     return Math.sqrt(this.cordenadas.reduce((acc, indice) => acc + indice ** 2, 0));
    }   

}

const entradaUm = new Coordenadas([37, 42, 15])

console.log(entradaUm.verificaEstacao())
console.log(entradaUm.verificarDistancia())


