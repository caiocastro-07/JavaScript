// vamos criar uma classe que representa um personagem de um jogo, onde vai ter nome e uma vida. 
// a vida vai ser de 100 e consforme vai tomando dano vai mostrando no log, e ele pode recuperar vida tambem

class personagem {
    constructor(nome, vida) {
        this.nomePersonagem = nome;
        this.vidaPersonagem = vida;
    }
        receberDano(dano){
            this.vidaPersonagem -= dano;
            console.log('O personagem ' + this.nomePersonagem + ' recebeu ' + dano + ' de dano e agora tem ' + this.vidaPersonagem + ' de vida.');
        }
        receberCura(cura) {
            this.vidaPersonagem += cura;
            console.log('O personagem ' + this.nomePersonagem + ' recebeu ' + cura + ' de cura e agora tem ' + this.vidaPersonagem + ' de vida.');
        }
    
}


const heroi = new personagem('Caio', 100);

console.log(heroi.receberDano(20));
console.log(heroi.receberCura(15));