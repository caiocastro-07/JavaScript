const pedidos = [
    { id: 1, cliente: "Ana", restaurante: "Burger King", valor: 45.90, status: "entregue", formaPagamento: "pix", tempoEntrega: 25, avaliacao: 5 },
    { id: 2, cliente: "Bruno", restaurante: "McDonald's", valor: 38.50, status: "cancelado", formaPagamento: "cartao", tempoEntrega: 0, avaliacao: 0 },
    { id: 3, cliente: "Carlos", restaurante: "Burger King", valor: 62.00, status: "entregue", formaPagamento: "dinheiro", tempoEntrega: 35, avaliacao: 4 },
    { id: 4, cliente: "Diana", restaurante: "Subway", valor: 29.90, status: "entregue", formaPagamento: "pix", tempoEntrega: 18, avaliacao: 5 },
    { id: 5, cliente: "Eduardo", restaurante: "McDonald's", valor: 55.00, status: "preparando", formaPagamento: "cartao", tempoEntrega: 0, avaliacao: 0 },
    { id: 6, cliente: "Fernanda", restaurante: "Burger King", valor: 41.00, status: "entregue", formaPagamento: "pix", tempoEntrega: 22, avaliacao: 3 },
    { id: 7, cliente: "Gabriel", restaurante: "Subway", valor: 33.00, status: "saiu para entrega", formaPagamento: "dinheiro", tempoEntrega: 0, avaliacao: 0 },
    { id: 8, cliente: "Helena", restaurante: "Pizza Hut", valor: 78.00, status: "entregue", formaPagamento: "cartao", tempoEntrega: 45, avaliacao: 5 },
    { id: 9, cliente: "Igor", restaurante: "Burger King", valor: 27.50, status: "cancelado", formaPagamento: "pix", tempoEntrega: 0, avaliacao: 0 },
    { id: 10, cliente: "Juliana", restaurante: "McDonald's", valor: 49.90, status: "entregue", formaPagamento: "pix", tempoEntrega: 30, avaliacao: 4 },
    { id: 11, cliente: "Karen", restaurante: "Subway", valor: 31.00, status: "entregue", formaPagamento: "cartao", tempoEntrega: 20, avaliacao: 5 },
    { id: 12, cliente: "Lucas", restaurante: "Pizza Hut", valor: 85.00, status: "entregue", formaPagamento: "pix", tempoEntrega: 50, avaliacao: 4 },
];
main(pedidos)

function main(pedidos){
    const SomaTotal = pedidos.reduce((acc, p ) => acc + p.valor, 0 )
    console.log('1 - Soma total geral: R$', SomaTotal)

    console.log("2 - Total de pedidos: ", pedidos.length)

    const maxKey = CalculaMaiorValor(pedidos);   
    console.log("3 - Pedido com maior valor: ", maxKey)

    const Minimo = CalculaMenor(pedidos)
    console.log("4 - Pedidos com menor valor: ", Minimo)

    const Media = CalcularMedia(SomaTotal, pedidos)
    console.log("5 - Media dos valores: ", (Media).toFixed(2))

    console.log('6 - Contagem por status: Entregues: ',
    pedidos.filter(p => p.status === 'entregue').length,
    'Cancelados: ',
    pedidos.filter(p => p.status === 'cancelado').length,
    'Saiu para a entrega: ',
    pedidos.filter(p => p.status === 'saiu para entrega').length,
    'Em preparo: ',
    pedidos.filter(p => p.status === 'preparando').length,)
    
    console.log('7 - Por metodo de pagamento: Pix - ',
        pedidos.filter(p => p.formaPagamento === 'pix').length,
        'cartao -', pedidos.filter(p => p.formaPagamento === 'cartao' ).length,
        'dinheiro -', pedidos.filter(p => p.formaPagamento === 'dinheiro').length,
    )
    
    console.log(' 8 - Avaliação por restaurante: Burguer King - ',
        pedidos.filter(p => p.status === 'entregue' && p.avaliacao >= 0 && p.restaurante === "Burger King").length, ", McDonald's -",
        pedidos.filter(p => p.avaliacao >= 0 && p.status === 'entregue' && p.restaurante === "McDonald's").length, ", Subway - ",
        pedidos.filter(p => p.avaliacao >= 0 && p.status === 'entregue' && p.restaurante === 'Subway').length, ", Pizza Hut - ",
        pedidos.filter(p => p.avaliacao >= 0 && p.status === 'entregue' && p.restaurante === 'Pizza Hut').length,
    )

    console.log("9 - Pedido mais caro: ", maxKey)

    console.log("10 - Pedidos com maior avaliação")

    const RestauranteMaiorFaturamento = CalculaMaiorFaturamente(pedidos)


}
function CalculaMaiorValor(pedidos){ 
    return Math.max(...pedidos.map(p => p.valor))
}

function CalculaMenor(pedidos) { return Math.min(...pedidos.map(p => p.valor))}
function CalcularMedia(SomaTotal, pedidos) { return SomaTotal / pedidos.length }

