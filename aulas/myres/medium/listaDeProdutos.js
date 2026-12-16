function filtrarPromocoes(produtos) {
    return produtos.filter(p => p.desconto >= 20).map(p => ({nome: p.nome,precoFinal: Number((p.preco * (1 - p.desconto / 100)).toFixed(2)), categoria: p.categoria})).sort((a, b) => b.precoFinal - a.precoFinal);}


const produtos = [
    { nome: 'Notebook', preco: 3500, desconto: 15, categoria: 'Eletrônicos' },
    { nome: 'Mouse', preco: 120, desconto: 25, categoria: 'Eletrônicos' },
    { nome: 'Teclado', preco: 200, desconto: 30, categoria: 'Eletrônicos' },
    { nome: 'Monitor', preco: 900, desconto: 10, categoria: 'Eletrônicos' },
    { nome: 'Cadeira', preco: 800, desconto: 20, categoria: 'Móveis' },
    { nome: 'Mesa', preco: 1200, desconto: 50, categoria: 'Móveis' },
    { nome: 'Lâmpada', preco: 40, desconto: 5, categoria: 'Casa' }
];
const resultado = filtrarPromocoes(produtos);
console.log(resultado);
