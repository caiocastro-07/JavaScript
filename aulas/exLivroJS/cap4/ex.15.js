const prompt = require("prompt-sync")()
const produto = String(prompt("digite o nome do produto: "))
const precoProd = Number(prompt("digite o valor do produto: "))

const aux = Math.floor(precoProd / 20)
const parcelas = aux === 0 ? 1 : aux > 6 ? 6 : aux; // se aux for igual a 0, retorne um, se não se aux for maior 6
                                                    // retorne 6, se não retorne o valor
const valorParcela = precoProd / parcelas
console.log(`O produto ${produto} pode ser parcelado em: ${parcelas}X de R$${valorParcela}`)