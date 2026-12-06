// nesse exercicio vamos fazer com que um porduto receba desconto e retorne o valor total
class receberDados {
    constructor(nomeProduto, precoProduto){
        this.nomeProduto = nomeProduto;
        this.precoProduto = precoProduto;
    }
    calcularDesconto(desconto) {
    const valorDesconto = this.precoProduto * (desconto / 100); 
    this.precoProduto -= valorDesconto;                        
    console.log('O valor do produto com desconto ficou: R$' + this.precoProduto);
    }
}

class somaTudo extends receberDados{
    constructor(nomeProduto, precoProduto, valorFrete){
        super(nomeProduto, precoProduto)
        this.valorFrete = valorFrete
    }
    produtoFinal(){
        const valorTotal = this.precoProduto + this.valorFrete
        console.log('O valor total ficou: R$' + valorTotal)
    }
}

const produtoFinal = new somaTudo('Teclado mecanico', 200, 30)

produtoFinal.calcularDesconto(15)
produtoFinal.produtoFinal()