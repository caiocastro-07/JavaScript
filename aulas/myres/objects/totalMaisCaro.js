const produtos = [
    { nome: "Caderno", preco: 15.5, quantidade: 80 },
    { nome: "Caneta", preco: 2.0, quantidade: 50 },
    { nome: "Mochila", preco: 120.0, quantidade: 3 }
];

const prodMaisCaro = maisCaro(produtos);
const total = produtos.reduce((acc, item) => acc + item.preco * item.quantidade, 0);
const novoObjeto = transformaEmObjeto(prodMaisCaro, total);

console.log(novoObjeto); // { total: 615.5, maisCaro: 'Mochila' }

function transformaEmObjeto(prodMaisCaro, total){
    return {
        total: total,
        maisCaro: prodMaisCaro
    };
}

function maisCaro(produtos){
    let nome = null;
    let maior = -Infinity;

    for (const p of produtos) {
        if (p.quantidade === 0) continue;
        
        if (p.preco * p.quantidade > maior) {
        maior = p.preco * p.quantidade; // Atualiza com o total
        nome = p.nome;
        }
    }
    return nome;
}
