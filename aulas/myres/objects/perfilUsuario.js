function criarPerfilUsuario(nome, idade, interesses){
    const perfil = {
        nome: nome,
        year: idade,
        interesses: interesses,
        maiorIdade: idade >= 18,
        quantidadeInteresses: interesses.length,
        apresentacao: (`Olá me chamo ${nome}, tenho ${idade} anos de idade e gosto de ${interesses.join(", ")}`)
    }
    return perfil
}

const usuario = criarPerfilUsuario("Ana Silva", 25, ["leitura", "natação", "programação"])
console.log(usuario)

console.log(criarPerfilUsuario("João", 16, ["games"])) 
console.log(criarPerfilUsuario("Maria", 30, []))
console.log(criarPerfilUsuario("Pedro", 18, ["música", "viagem", "fotografia", "culinária"])) 