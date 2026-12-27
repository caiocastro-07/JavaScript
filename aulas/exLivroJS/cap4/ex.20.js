const prompt = require("prompt-sync")()
const lado1 = Number(prompt("digite primeiro lado: "))
const lado2 = Number(prompt("digite segundo lado: "))
const lado3 = Number(prompt("digite terceiro lado: "))

const msg = verificaTriangulos(lado1, lado2, lado3)
console.log(msg)

function verificaTriangulos(l1, l2, l3){
    if ( l1 > l2 + l3 || l2 > l1 + l2 || l3 > l2 + l1 ){
        return "Não é possivel formar um triangulo."
    }else {
        if (l1 === l2 && l1 === l3 && l2 === l3){
            return "É um triangulo Equilatero."
        } else if (l1 === l2 || l1 === l3 || l2 === l3){
            return "É um triangulo Isósceles."
        } else {
            return "É um triangulo Escaleno."
        }
    }
}