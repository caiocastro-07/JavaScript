class analiseTurma {
    constructor(alunos){
        this.alunos = alunos
    }
    separar(){
        this.media = 0
        for (let i = 0; i < alunos[4].length; i++){
            this.media += alunos[i][4]
        }
        console.log(this.media)
    }
}



const analise = new analiseTurma(alunos)

const alunos = [
    { id: 1, nome: "Lucas", turma: "A", notas: [8, 7, 9, 6], faltas: 2, bolsa: true },
    { id: 2, nome: "Mariana", turma: "A", notas: [9, 9, 8, 10], faltas: 0, bolsa: false },
    { id: 3, nome: "Pedro", turma: "B", notas: [5, 6, 7, 5], faltas: 8, bolsa: true },
    { id: 4, nome: "Ana", turma: "B", notas: [7, 8, 7, 8], faltas: 3, bolsa: false },
    { id: 5, nome: "Carlos", turma: "A", notas: [6, 5, 6, 7], faltas: 5, bolsa: true },
    { id: 6, nome: "Juliana", turma: "C", notas: [10, 9, 10, 9], faltas: 1, bolsa: false },
    { id: 7, nome: "Rafael", turma: "C", notas: [4, 5, 6, 4], faltas: 10, bolsa: true },
    { id: 8, nome: "Fernanda", turma: "B", notas: [8, 7, 9, 8], faltas: 2, bolsa: false },
    { id: 9, nome: "Bruno", turma: "C", notas: [7, 6, 7, 6], faltas: 4, bolsa: true },
    { id: 10, nome: "Sofia", turma: "A", notas: [9, 8, 9, 10], faltas: 0, bolsa: false },
];

console.log(medias())