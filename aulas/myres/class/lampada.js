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
        console.log('A cor da lampada mudou para ' + cor)
    }
    desligar() {
        console.log('A lampada foi desligada')
    }
    
}


const lampada = new lampadaInteligente('branca');

lampada.ligar()
lampada.mudarCor('azul')
lampada.desligar()