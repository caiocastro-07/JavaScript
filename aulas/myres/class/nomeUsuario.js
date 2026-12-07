class perfilUsuario{
    #nomeUsuario
    constructor(userName){
        this.#nomeUsuario = userName;
    }
    get gerarNomeUser() {
        return '@' + this.#nomeUsuario
    }
    set gerarNomeUser(novoNome) {
        if (novoNome >= 3){
            novoNome
            this.#nomeUsuario = novoNome
            console.log("nome de usuario atualizado! novo nome: " + this.#nomeUsuario)
        } 
        else {
            console.log("nome de usuario invalido!")
        }
    }


}

const perfil = new perfilUsuario('caio_dev')

console.log(perfil.gerarNomeUser); // Aciona o GET -> Deve exibir: @caio_dev

perfil.gerarNomeUser = "ab";       // Aciona o SET -> Deve exibir: Erro: o nome de usuário precisa ter pelo menos 3 letras!
console.log(perfil.gerarNomeUser); // Aciona o GET -> Continua @caio_dev

perfil.gerarNomeUser = "alves";    // Aciona o SET -> Deve exibir: Nome de usuário alterado para @alves
console.log(perfil.gerarNomeUser); // Aciona o GET -> Agora exibe: @alves