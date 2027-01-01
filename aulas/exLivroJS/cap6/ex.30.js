/**
 * Elaborar um programa que leia nome e idade de ‘n’ clientes de um
banco (até ser digitado ‘Fim’ no nome). Após, classifique e exiba os
clientes em 2 grupos: preferencial (a partir de 60 anos) e Fila normal (até
59 anos). Informe a ordem de atendimento em cada grupo de acordo com a
chegada dos clientes.

 */

const prompt= require("prompt-sync")()
const clientes = []

do {
    const nome = prompt("digite o nome do cliente: ")
    if (nome  === "Fim"){
        break
    }
    const idade = Number(prompt("digite a idade do cliente: "))
    clientes.push({nome, idade})
    console.log("Cliente cadastrado.\n")

} while(true)
console.log("\nFila Preferencial")    // \n no início gera uma nova linha
console.log("-".repeat(40))
const preferencial = clientes.filter(i => i.idade >= 60)
preferencial.forEach((fila, i) => {
    console.log(`${i + 1}. ${fila.nome}`)
})

console.log("\nFila Normal")
console.log("-".repeat(40))
const filaNormal = clientes.filter(cliente => cliente.idade < 60)
filaNormal.forEach((fila, i) => {
    console.log(`${i + 1}. ${fila.nome}`)
})