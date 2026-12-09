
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
    const pedidosEntregues = VerificaEntregues(pedidos)
    console.log("1 - Pedidos entregues: ", pedidosEntregues.map(e => e.id))

    const PedidosNaoCancelados = NaoCancelados(pedidos)
    console.log("2 - Pedidos Não cancelados: ", PedidosNaoCancelados.map(c => c.id))

    const PedidosPagosComPix = PagosComPix(pedidos)
    console.log("3 - Pedidos pagos com Pix: ", PedidosPagosComPix.map(p => p.id))

    const PedidosBurguerKing = BK(pedidos)
    console.log("4 - Pedidos do Burguer King (BK): ", PedidosBurguerKing.map(bk => bk.id))

    const PedidosAcimaDeCinquenta = AcimaDeCinquenta(pedidos)
    console.log("5 - Pedidos acima de R$50: ", PedidosAcimaDeCinquenta.map(c => c.id))

    const EntreguesEPagosComPix = EntreguePix(pedidos)
    console.log("6 - Entregues e pagos com Pix: ", EntreguesEPagosComPix.map(e => e.id))

    const MacOuSubway = MCS(pedidos)
    console.log("7 - Pedidos do MC ou do Subway: ", MacOuSubway.map(ms => ms.id))

    const PedidosAte30Min = EntreguesAteTrintaMin(pedidos)
    console.log("8 - Pedidos Entregues até 30 minutos: ", PedidosAte30Min.map(a => a.id))
    
    const Cancelados = CanceladosOuValorMenor(pedidos)
    console.log("9 - Pedidos cancelados ou com valor menor que R$30: ", Cancelados.map(c => c.id))
}
function VerificaEntregues(pedidos){
    return pedidos.filter(e => e.status === 'entregue')
}
function NaoCancelados(pedidos){
    return pedidos.filter(c => c.status !== 'cancelado')
}
function PagosComPix(pedidos){
    return pedidos.filter(p => p.formaPagamento === "pix")
}
function BK(pedidos){
    return pedidos.filter(bk => bk.restaurante === "Burger King")
}
function AcimaDeCinquenta(pedidos){
    return pedidos.filter(c => c.valor > 50.00)
}
function EntreguePix(pedidos){return pedidos.filter(p => p.status === 'entregue' && p.formaPagamento === 'pix')}
function MCS(pedidos){return pedidos.filter(mc => mc.restaurante === "McDonald's'" || mc.restaurante === "Subway")}
function EntreguesAteTrintaMin(pedidos) { return pedidos.filter(min => min.status === 'entregue' && min.tempoEntrega <= 30)}
function CanceladosOuValorMenor(pedidos) { return pedidos.filter(c => c.status === 'cancelado' || c.formaPagamento < 30.00)}