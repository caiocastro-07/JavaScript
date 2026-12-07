class pedido {
    #status = 'Pendente'
    constructor(cliente, valorPago){
        this.cliente = cliente
        this.valorPago = valorPago
    }
    get status(){
        return this.#status
    }
    set status(novoStatus){
        if (novoStatus === 'Pago' || novoStatus === 'Cancelado' || novoStatus === 'Enviado'){
            this.#status = novoStatus

        } else {
            console.log('Status inválido!')
        }
    }
    calcularTotal(){
        return this.valorPago
    }
    static infoLoja(){
        console.log('Sistema de Pedidos v1.0 - Entregas para todo o Brasil.')
    }
}
class pedidoExpress extends pedido {
    constructor(cliente, valorPago, taxaExpress){
        super(cliente, valorPago)
        this.taxa = taxaExpress
    }
    calcularTotal(){
        return this.valorPago + this.taxa
    }
}
pedido.infoLoja()

const p1 = new pedido('caio', 100)
const p2 = new pedidoExpress('Maria' , 150, 20)

console.log("O valor final do pedido de " + p1.cliente + ' é de: RS'  + p1.calcularTotal())
console.log("O valor final do pedido de " + p2.cliente + ' é de: RS'  + p2.calcularTotal())

console.log("Status inicial:", p1.status);
p1.status = "Perdido"; // Inválido!
p1.status = "Pago";    // Válido!
console.log("Status final:", p1.status);