/**
 * Elaborar um programa que simule saques em um caixa eletrônico de um
banco. Ler o valor solicitado por clientes até ser digitado 0. Sabendo que o
caixa dispõe apenas de notas de 10, exiba após cada leitura se o saque é
válido ou inválido. Ao final, listar os saques válidos e a soma dos saques.
Exiba também o número de saques inválidos.
 */
const prompt= require("prompt-sync")()
console.log("Informe o valor do saque ou digite 0 para sair: ")
const saques =[]
const invalidos = []
do {
    const valor = Number(prompt("Saque: R$"))
    if ( valor === 0){
        break
    }else if(valor % 10 !== 0 ){
        console.log("Valor invalido!")
        invalidos.push(valor)
    } else{
        console.log("Valor valido e ja cadastrado!")
        saques.push(valor)
    }
} while (true)
console.log(`Saques validos: ${saques.join(", ")}`)
console.log(`Soma dos saques: ${saques.reduce((acc, i) => acc + i, 0)}`)
console.log("Valores invalidos: ", invalidos.join(", "))