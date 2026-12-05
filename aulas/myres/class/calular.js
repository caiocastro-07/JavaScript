// nesse exercicio vamos praticar herança, onde uma subclasse herda dados de outra classe
// na classe principal teremos o nome do celular e na subclasse a bateria
class SmartPhone {
    constructor(modelo, porcentagem){
        this.ligado = false;
        this.modeloCelular = modelo
        this.bateria = porcentagem
    }

    ligar(){
        this.ligado  = true
        console.log('o aparelho esta ligado')
    }
    
}

class subSmartPhone extends SmartPhone{
    constructor(nome, bateria){
        super(nome);
        this.bateria = bateria;
    }
    usarApp(uso){
        this.bateria -= uso;
        console.log('O aparelho esta com ' + this.bateria)
    }
    desligar(){
        this.ligado = false;
        console.log('o aparelho foi desligado')
    }
    
}


const celular = new subSmartPhone('Xiaomi Redmi', 100)

celular.ligar()
celular.usarApp(28)
celular.desligar()