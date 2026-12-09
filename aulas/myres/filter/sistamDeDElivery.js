// ============================================
// REDUCE - Soluções Completas (Delivery)
// ============================================

const pedidos = [
    { id: 1, cliente: 'Ana', restaurante: 'Burger King', valor: 45.90, status: 'entregue', formaPagamento: 'pix', tempoEntrega: 25, avaliacao: 5 },
    { id: 2, cliente: 'Bruno', restaurante: 'McDonald\u0027s', valor: 38.50, status: 'cancelado', formaPagamento: 'cartao', tempoEntrega: 0, avaliacao: 0 },
    { id: 3, cliente: 'Carlos', restaurante: 'Burger King', valor: 62.00, status: 'entregue', formaPagamento: 'dinheiro', tempoEntrega: 35, avaliacao: 4 },
    { id: 4, cliente: 'Diana', restaurante: 'Subway', valor: 29.90, status: 'entregue', formaPagamento: 'pix', tempoEntrega: 18, avaliacao: 5 },
    { id: 5, cliente: 'Eduardo', restaurante: 'McDonald\u0027s', valor: 55.00, status: 'preparando', formaPagamento: 'cartao', tempoEntrega: 0, avaliacao: 0 },
    { id: 6, cliente: 'Fernanda', restaurante: 'Burger King', valor: 41.00, status: 'entregue', formaPagamento: 'pix', tempoEntrega: 22, avaliacao: 3 },
    { id: 7, cliente: 'Gabriel', restaurante: 'Subway', valor: 33.00, status: 'saiu para entrega', formaPagamento: 'dinheiro', tempoEntrega: 0, avaliacao: 0 },
    { id: 8, cliente: 'Helena', restaurante: 'Pizza Hut', valor: 78.00, status: 'entregue', formaPagamento: 'cartao', tempoEntrega: 45, avaliacao: 5 },
    { id: 9, cliente: 'Igor', restaurante: 'Burger King', valor: 27.50, status: 'cancelado', formaPagamento: 'pix', tempoEntrega: 0, avaliacao: 0 },
    { id: 10, cliente: 'Juliana', restaurante: 'McDonald\u0027s', valor: 49.90, status: 'entregue', formaPagamento: 'pix', tempoEntrega: 30, avaliacao: 4 },
    { id: 11, cliente: 'Karen', restaurante: 'Subway', valor: 31.00, status: 'entregue', formaPagamento: 'cartao', tempoEntrega: 20, avaliacao: 5 },
    { id: 12, cliente: 'Lucas', restaurante: 'Pizza Hut', valor: 85.00, status: 'entregue', formaPagamento: 'pix', tempoEntrega: 50, avaliacao: 4 },
];

// ============================================
// PARTE 1 - BÁSICOS (números)
// ============================================

// 1. Soma total de todos os valores
const totalGeral = pedidos.reduce((acc, p) => acc + p.valor, 0);

// 2. Contar quantos pedidos existem
const qtdPedidos = pedidos.reduce((acc, p) => acc + 1, 0);

// 3. Maior valor (número)
const maiorValor = pedidos.reduce((acc, p) => p.valor > acc ? p.valor : acc, 0);

// 4. Menor valor (número)
const menorValor = pedidos.reduce((acc, p) => p.valor < acc ? p.valor : acc, Infinity);

// 5. Média de todos os valores
const mediaGeral = pedidos.reduce((acc, p) => acc + p.valor, 0) / pedidos.length;

// ============================================
// PARTE 2 - AGRUPAMENTO EM OBJETO
// ============================================

// 6. Contagem por status → {entregue: 8, cancelado: 2, ...}
const porStatus = pedidos.reduce((acc, p) => {
    acc[p.status] = (acc[p.status] || 0) + 1;
    return acc;
}, {});

// 7. Total por cliente → {Ana: 45.90, Bruno: 38.50, ...}
const porCliente = pedidos.reduce((acc, p) => {
    acc[p.cliente] = (acc[p.cliente] || 0) + p.valor;
    return acc;
}, {});

// 8. Total por restaurante → {Burger King: 135.40, ...}
const porRestaurante = pedidos.reduce((acc, p) => {
    acc[p.restaurante] = (acc[p.restaurante] || 0) + p.valor;
    return acc;
}, {});

// 9. Contagem por forma de pagamento → {pix: 5, cartao: 4, dinheiro: 3}
const porPagamento = pedidos.reduce((acc, p) => {
    acc[p.formaPagamento] = (acc[p.formaPagamento] || 0) + 1;
    return acc;
}, {});

// 10. Soma de avaliações por restaurante (só entregues)
const avalPorRestaurante = pedidos.reduce((acc, p) => {
    if (p.status === 'entregue') {
        acc[p.restaurante] = (acc[p.restaurante] || 0) + p.avaliacao;
    }
    return acc;
}, {});

// ============================================
// PARTE 3 - AVANÇADOS (comparação / objeto complexo)
// ============================================

// 11. Pedido mais caro (objeto completo)
const pedidoMaisCaro = pedidos.reduce((max, p) => p.valor > max.valor ? p : max);

// 12. Pedido com maior avaliação (só entregues)
const maiorAvaliacao = pedidos
    .filter(p => p.status === 'entregue')
    .reduce((max, p) => p.avaliacao > max.avaliacao ? p : max);

// 13. Cliente que mais gastou → {cliente: 'Lucas', total: 85}
const totaisPorCliente = pedidos.reduce((acc, p) => {
    acc[p.cliente] = (acc[p.cliente] || 0) + p.valor;
    return acc;
}, {});

const maiorGastador = Object.entries(totaisPorCliente)
    .reduce((max, [cliente, total]) => total > max.total ? { cliente, total } : max, 
            { cliente: '', total: 0 });

// 14. Restaurante com maior faturamento → {restaurante: 'Pizza Hut', total: 163}
const totaisPorRestaurante = pedidos.reduce((acc, p) => {
    acc[p.restaurante] = (acc[p.restaurante] || 0) + p.valor;
    return acc;
}, {});

const topRestaurante = Object.entries(totaisPorRestaurante)
    .reduce((max, [restaurante, total]) => total > max.total ? { restaurante, total } : max,
            { restaurante: '', total: 0 });

// 15. Status do pedido mais demorado (maior tempoEntrega entre entregues)
const maisDemorado = pedidos
    .filter(p => p.status === 'entregue')
    .reduce((max, p) => p.tempoEntrega > max.tempoEntrega ? p : max);

// ============================================
// PARTE 4 - PADRÕES ESPECIAIS
// ============================================

// 16. Array único de restaurantes (sem duplicatas)
const restaurantesUnicos = pedidos.reduce((acc, p) => {
    return acc.includes(p.restaurante) ? acc : [...acc, p.restaurante];
}, []);

// 17. Objeto indexado por id → {1: {pedido...}, 2: {...}, ...}
const indexadoPorId = pedidos.reduce((acc, p) => {
    acc[p.id] = p;
    return acc;
}, {});

// 18. Achatamento (flatten) - array de arrays
const arrays = [[1, 2], [3, 4], [5]];
const achatado = arrays.reduce((acc, arr) => [...acc, ...arr], []);

// 19. Soma de valores de pedidos PIX
const totalPix = pedidos.reduce((acc, p) => 
    p.formaPagamento === 'pix' ? acc + p.valor : acc, 0);

// 20. Média de tempo de entrega (só entregues) - acumulador com soma + qtd
const mediaTempo = pedidos
    .filter(p => p.status === 'entregue')
    .reduce((acc, p) => {
        acc.soma += p.tempoEntrega;
        acc.qtd++;
        return acc;
    }, { soma: 0, qtd: 0 });

// ============================================
// TESTES
// ============================================
console.log('1 - Total:', totalGeral.toFixed(2));                    // 656.70
console.log('2 - Qtd:', qtdPedidos);                                 // 12
console.log('3 - Maior:', maiorValor);                               // 85
console.log('4 - Menor:', menorValor);                               // 27.5
console.log('5 - Média:', mediaGeral.toFixed(2));                    // 54.73
console.log('6 - Por status:', porStatus);
console.log('7 - Por cliente:', porCliente);
console.log('8 - Por restaurante:', porRestaurante);
console.log('9 - Por pagamento:', porPagamento);
console.log('10 - Aval por rest:', avalPorRestaurante);
console.log('11 - Mais caro:', pedidoMaisCaro.id, pedidoMaisCaro.valor);
console.log('12 - Maior aval:', maiorAvaliacao.id, maiorAvaliacao.avaliacao);
console.log('13 - Maior gastador:', maiorGastador);
console.log('14 - Top restaurante:', topRestaurante);
console.log('15 - Mais demorado:', maisDemorado.id, maisDemorado.tempoEntrega);
console.log('16 - Restaurantes únicos:', restaurantesUnicos);
console.log('17 - Indexado IDs:', Object.keys(indexadoPorId));
console.log('18 - Achatado:', achatado);
console.log('19 - Total PIX:', totalPix.toFixed(2));
console.log('20 - Média tempo:', (mediaTempo.soma / mediaTempo.qtd).toFixed(2));

// ============================================
// OS 4 PADRÕES QUE COBREM 90% DOS CASOS
// ============================================
//
// 1. SOMA / CONTAGEM simples
//    .reduce((acc, item) => acc + item.valor, 0)
//
// 2. AGRUPAMENTO em objeto {chave: total}
//    .reduce((acc, item) => {
//        acc[item.chave] = (acc[item.chave] || 0) + item.valor;
//        return acc;
//    }, {})
//
// 3. MÁXIMO / MÍNIMO (objeto completo)
//    .reduce((max, item) => item.valor > max.valor ? item : max)
//
// 4. ACUMULADOR COMPLEXO (soma + qtd + outros)
//    .reduce((acc, item) => {
//        acc.soma += item.valor;
//        acc.qtd++;
//        return acc;
//    }, {soma: 0, qtd: 0})
