class Pilot {
    constructor(nome, sobrenome, aniversario) {
        this.nome = nome;
        this.sobrenome = sobrenome;
        this.aniversario = new Date(aniversario);
        this.licenca_de_voo = false;

    } 

    gerarlicenca() {
        let licenca = ''

        for (let i = 0; i < 5; i++) {
            licenca += this.sobrenome[i] ? this.sobrenome[i].toUpperCase() : '9'; // o ? é um atalho do if, se a letra existir ele pega ela, se não ele coloca 9
        }

        licenca += '-'
        licenca += this.aniversario.getFullYear().toString()[2]
        licenca += this.adicionarMaisUm()
        licenca += this.aniversario.getFullYear().toString()[3]
        licenca += '.'
        licenca += this.nome[0].toLowerCase();

        this.licenca_de_voo = licenca;
    }

    adicionarMaisUm() {
        this.aniversario.getMonth() < 9 ? (this.aniversario.getMonth() + 1) : (this.aniversario.getMonth() + 1)
    }   // this.aniversario.getMonth() < 9 ? return (this.aniversario.getMonth() + 1) : return (this.aniversario.getMonth() + 1)
}


const pilot1 = new Pilot('John', 'Castro', '01-05-1990');
const pilot2 = new Pilot('Alice', 'Silva', '15-12-1995');
const pilot3 = new Pilot('Bob', 'Santos', '22-08-1985');

pilot1.gerarlicenca();
pilot2.gerarlicenca();
pilot3.gerarlicenca();

console.log(pilot1);
console.log(pilot2);
console.log(pilot3);