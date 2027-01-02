const aprovados = []
const prompt = require("prompt-sync")()
const notaMinima = Number(prompt("Digite a nota minima: "))
do {
    console.log("digite 000 para sair.\n")

    const nome = prompt("digite o nome do canditado: ")
    if (nome === "000"){
        break
    }
    const nota = Number(prompt("digie anota do canditado: "))
    
    if (nota >= notaMinima){
        aprovados.push({nome, nota})
    }
}while(true)
    console.log("APROVADOS")
for (const i of aprovados){
    console.log(`${i.nome} - ${i.nota}`)
}