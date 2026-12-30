const prompt = require("prompt-sync")()
const kids = []

while (true) {
    const entrada = prompt("sair[0] adicionar[1] mostrar lista[2]:   ")
    const opcoes = Number(entrada)

    if (entrada === null || entrada.trim() === "") {
        console.log("Digite uma opção válida.")
        continue
    }

    if (opcoes === 0) {
        break
    } else if (opcoes === 1) {
        const nome = prompt("digite o nome da criança: ")
        const idade = Number(prompt("digite a idade da criança: "))
        if (idade > 12) {
            console.log("Idade não permitida para entrar no parquinho!\n")
        } else {
            kids.push({ nome, idade })
        }
    } else if (opcoes === 2) {
        for (const i of kids) {
            console.log(`Nome: ${i.nome} - Idade: ${i.idade}`)
        }
    } else {
        console.log("Opção inválida.\n")
    }
}
