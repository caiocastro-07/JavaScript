// nese exercicio vamos praticar tbm classes e subClasses
// vamos fazer uma conta bancaria com juros aplicados
class Conta { // classe pai, onde a subclasse herdara tudo
    constructor(titular, saldo,){ // passamos o nome do titular e o saldo atual
        this.titular = titular;
        this.saldoAtual = saldo;
    }

    deposito(valor){ // criamos a função deposito
        this.saldoAtual += valor
        console.log('A conta recebeu um valor de R$' + valor + '. O Saldo atual é de: R$' + this.saldoAtual)
    }
}

class contaPoupanca extends Conta { //  a subclasse o extends faz a parte de herdar os dados da classe pai
    constructor(titular, saldo, taxaRendimento){
        super(titular, saldo, taxaRendimento)
        this.rendimento = taxaRendimento
    }
    juros(){
        const jurosAplicados = this.saldoAtual * this.rendimento
        this.saldoAtual += jurosAplicados
        console.log('Juros Aplicado! so saldo atual é de: R$' + this.saldoAtual)
    }
    
}


const minhaPoupanca = new contaPoupanca('Caio Alves', 1000, 0.05) // criamos uma constante que vai chamar nossa subclasse e suas funções

minhaPoupanca.deposito(200) // aqui chamamos as funções dentro da classe, passando o paramentro
minhaPoupanca.juros()