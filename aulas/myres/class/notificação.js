class notificacaoNormal {
    constructor(mensagem){
        this.mensagem = mensagem
    }
    alarme() {
        console.log(this.mensagem)
    }

}

class notificaoUrgente extends notificacaoNormal {
    alarme(){
        console.log(this.mensagem)
    }
}

const alarmeNormal = new notificacaoNormal('Previsão de tempestades!')
const alarmeEmergencia = new notificaoUrgente('FECHA AS JANELA NEGUIN É HJ QUE TUA CASA CAI! kkkkkk')

alarmeNormal.alarme()
alarmeEmergencia.alarme()