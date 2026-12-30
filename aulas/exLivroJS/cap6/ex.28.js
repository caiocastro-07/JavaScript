const prompt = require("prompt-sync")()
const kids = []
while(true){
    const nome = prompt("digite o nome da criança: ")
    const idade = Number(prompt("digite a idade da criança: "))
    kids.push({nome: nome, idade: idade})
    for (const i of kids){
        console.log(`Nome: ${i.nome} - Idade: ${i.idade}`)
    }

    const sim_ou_nao = Number(prompt("deseja continuar? sim[1] - nao[0]  "))
    if (sim_ou_nao === 0){
        break
    }
}