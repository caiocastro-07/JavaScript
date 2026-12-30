const prompt = require("prompt-sync")()
const kids = []
while(true){
    const nome = prompt("digite o nome da criança: ")
    const idade = Number(prompt("digite a idade da criança: "))
    if (idade > 12) {
        console.log(`Idade não permitida para entrar no parquinho!\n`)
    }else {
        kids.push({nome: nome, idade: idade})

    const opcoes = Number(prompt("sair[0] adicionar[1] mostrar lista[2]\n"))
    if (opcoes === 0){
        break
    }else if (opcoes === 1){
        continue
    }else {
        for (const i of kids){
            console.log(`Nome: ${i.nome} - Idade: ${i.idade}`)
            }
        }
    }
    
}