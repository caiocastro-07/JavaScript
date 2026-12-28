const prompt = require("prompt-sync")();
const nomeFruta = prompt("digite o nome da fruta: ");
const quantidade = Number(prompt("digite um numero: "));

let resultado = nomeFruta;
for (let i = 1; i < quantidade; i++) {
    resultado += ' * ' + nomeFruta;
}
console.log(resultado);   