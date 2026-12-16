class Coordenadas{
    constructor(cordenadas){
        this.cordenadas = cordenadas
        this.estacao = this.verificaEstacao(this.cordenadas)
        this.distancia =  this.verificarDistancia(this.cordenadas)
    }

verificaEstacao() {
    
    const c = this.cordenadas
    switch (true) {
        case c[0] > 0 && c[1] > 0 && c[2] > 0:
            return "Alfa";
        case c[0] > 0 && c[1] > 0 && c[2] < 0:
            return  "Beta";
            ;
        case c[0] > 0 && c[1] < 0 && c[2] > 0:
            return "Gama";
            ;
        case c[0] > 0 && c[1] < 0 && c[2] < 0:
            return "Delta";
            ;
        case c[0] < 0 && c[1] > 0 && c[2] > 0:
            return "Epsilon";
            ;
        case c[0] < 0 && c[1] > 0 && c[2] < 0:
            return "zeta"
            ;
        case c[0] < 0 && c[1] < 0 && c[2] > 0:
            return "Sigma";
            ;
        case c[0] < 0 && c[1] < 0 && c[2] < 0:
            return "Omega";
            
        }
        
    }
    verificarDistancia(){
        return Math.sqrt(this.cordenadas.reduce((acc, indice) => acc + indice ** 2, 0));
    }
}

const entradaUm = new Coordenadas([37, 42, 15])
const entradaDois = new Coordenadas([-9, -9, -5])

console.log(entradaUm.verificaEstacao())
console.log(entradaUm.verificarDistancia())

console.log(entradaDois.verificaEstacao())
console.log(entradaDois.verificarDistancia())