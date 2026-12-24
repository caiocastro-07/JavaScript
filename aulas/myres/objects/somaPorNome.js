const vendas = [
    { vendedor: "Ana",   valor: 250 },
    { vendedor: "Bruno", valor: 180 },
    { vendedor: "Ana",   valor: 320 },
    { vendedor: "Carla", valor: 95  }
];

const valorTotal = somaValores(vendas)
console.log(valorTotal)

function somaValores(vendas) {
    const totais = {};
    for (const venda of vendas) { // cria um indice que vai navegar pelo objeto original
        const nome = venda.vendedor;
        const acumulado = totais[nome] ?? 0;   // se ainda não existe, começa do 0
        totais[nome] = acumulado + venda.valor;
    }

    return totais;
}

