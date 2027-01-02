const prompt = require("prompt-sync")();

console.log("Digite a seguir os clubes que participarão do campeonato. Aperte 0 para sair.");
const clubes = [];

do {
    const clube = prompt("Digite o clube: ");
    if (clube === "0") break;
    clubes.push(clube);
} while (true);

// 1) Listar clubes
console.log("\nClubes cadastrados:");
for (const c of clubes) console.log(c);

// 2) Verificar se é ímpar
if (clubes.length % 2 !== 0) {
    console.log("\nO número de clubes é ímpar. Não é possível montar a tabela.");
} else {
    // 3) Montar tabela: primeiro x último, segundo x penúltimo...
    console.log("\nTabela de jogos:");
    
    for (let i = 0; i < clubes.length / 2; i++) {
        console.log(`${clubes[i]} X ${clubes[clubes.length - 1 - i]}`)
        
    }}