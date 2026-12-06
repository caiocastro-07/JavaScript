// nesse exercicio vamos misturar # com sublasses
class Player {
    #volume = 50
    constructor(nomeFilme){
        this.nomeFilme = nomeFilme
        console.log('Volume de ' + this.nomeFilme + " está em: " + this.#volume)
    }
    aumentarVolume(volume){
        this.#volume += volume
        
        console.log("O volume de " + this.nomeFilme + ": " + this.#volume)
    }
}
class playerPremium extends Player{
    constructor(nomeFilme, qualidadeFilme){
        super(nomeFilme)
        this.qualidadeFilme = qualidadeFilme
    }
    modoCinema(){
        console.log("Ativando o modo cinema em " + this.qualidadeFilme + " para " + this.nomeFilme)
    }
}


const filme = new playerPremium("Jogos Vorazes", "4K")

filme.aumentarVolume(23)
filme.modoCinema()