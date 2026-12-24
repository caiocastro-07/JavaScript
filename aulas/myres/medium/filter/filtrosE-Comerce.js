function pedidosEntregues(pedidos){
    const statusEntregues = pedidos.filter(entrege => entrege.status === "entregue")
    const statusNaoCancelados = pedidos.filter(c => c.status !== "cancelado")
    return [statusEntregues, statusNaoCancelados]
}
function acimadeMil(pedidos){
    const comprasAcimaDeMil = pedidos.filter(ac => ac.total > 1000)
    return [comprasAcimaDeMil]
}

function pedidosEntreguesAcimaDe500(pedidos){
    const acimaDe500 = pedidos.filter(acima => acima.total > 500 && acima.status === "entregue" )
    return [acimaDe500]

}

function pedidosEmJaneiro(pedidos){
    const emJaneiro = pedidos.filter(p => p.data.includes("-01-"))
    return [emJaneiro]
}

function muitosPedidos(pedidos){
    const acimaDeDoisPedidos = pedidos.filter(dois => dois.itens > 2)
    return [acimaDeDoisPedidos]
}

function cancelados(pedidos){
    const canceladosPendente = pedidos.filter(c => c.status === "cancelado" || c.status === "pendente")
    return [canceladosPendente]
}

const pedidos = [
    { id: 1, cliente: "Ana", total: 350, status: "entregue", itens: 3, data: "2024-01-15" },
    { id: 2, cliente: "Bruno", total: 1200, status: "pendente", itens: 1, data: "2024-01-16" },
    { id: 3, cliente: "Carlos", total: 890, status: "cancelado", itens: 2, data: "2024-01-10" },
    { id: 4, cliente: "Diana", total: 450, status: "entregue", itens: 5, data: "2024-01-18" },
    { id: 5, cliente: "Eduardo", total: 2100, status: "entregue", itens: 2, data: "2024-01-12" },
    { id: 6, cliente: "Fernanda", total: 670, status: "pendente", itens: 4, data: "2024-01-20" },
    { id: 7, cliente: "Gabriel", total: 320, status: "cancelado", itens: 1, data: "2024-01-08" },
    { id: 8, cliente: "Helena", total: 1500, status: "entregue", itens: 3, data: "2024-01-22" },
];
function main(pedidos){
    const [entregues, naoCancelados] = pedidosEntregues(pedidos);
    console.log("1 - Entregues:", entregues.map(p => p.id));
    console.log("2 - Não cancelados:", naoCancelados.map(p => p.id));

    const [somaTotalAcimaDeMil] = acimadeMil(pedidos)
    console.log("3 - Acima de Mil Reais: ", somaTotalAcimaDeMil.map(a => a.id))

    const [entreguesAcimaDe500] = pedidosEntreguesAcimaDe500(pedidos)
    console.log("4 - Pedidos entregues e acima de 500:", entreguesAcimaDe500.map(b => b.id))

    const [emJaneiro] = pedidosEmJaneiro(pedidos)
    console.log("5 - Pedidos em Janeiro:", emJaneiro.map(janeiro => janeiro.id) )

    const [maisQueDois] = muitosPedidos(pedidos)
    console.log("6 - Mais que dois pedidos:", maisQueDois.map(m => m.id))

    const [pendentesCancelados] = cancelados(pedidos)
    console.log("7 - Pedidos cancelados: ", pendentesCancelados.map(c => c.id))
}
main(pedidos)