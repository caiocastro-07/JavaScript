// vamos aprender sobre # nas classes
// o # serve para criar uma varialvel que so pode ser acessada dentro da classe
class Cofre {
    #senha
    constructor(senhaCorreta){
        this.#senha = senhaCorreta
        this.aberto = false
    }

    abrirCofre(tentativa) {
        if (tentativa === this.#senha){
            console.log('Senha correta!')
            this.aberto = true
        }
        else{
            console.log('Senha invalida! Tente novamente')
        }
    }
}


const meuCofre = new Cofre('1234')

meuCofre.abrirCofre('0000')
meuCofre.abrirCofre ('1234')