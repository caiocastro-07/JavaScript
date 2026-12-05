// faremos um exercicio sobre classe que vai envolver valores booleanos
// esse exercicio consiste em criarmos uma classe onde ligamos uma lampada, mudamos a cor dela e logo em seguida desligamos
class lampadaInteligente{
    constructor(lampada){
        this.corLampada = lampada;
        this.lampadaLigada = false;
    }

    ligar(){
        this.lampadaLigada = true
        console.log('A lampada ' + this.corLampada + ' foi ligada')
    }

    mudarCor(cor){
        this.corLampada = cor
        console.log('A cor da lampada mudou para ' + this.corLampada)
    }
    desligar() {
        console.log('A lampada foi desligada')
        this.lampadaLigada = false
    }
    
}


const lampada = new lampadaInteligente('branca');

lampada.ligar()
lampada.mudarCor('azul')
lampada.desligar()