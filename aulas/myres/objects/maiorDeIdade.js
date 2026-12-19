const usuarios = [
    { nome: "Ana",   idade: 25 },
    { nome: "Bruno", idade: 16 },
    { nome: "Carla", idade: 30 },
    { nome: "Diego", idade: 17 },
    { nome: "Eva",   idade: 18 }
]
nomesMaioresDeIdade(usuarios)
function nomesMaioresDeIdade(usuarios){
    const filtrarMaiorDeIdade = usuarios.filter(c => c.idade >= 18).map(p => p.nome.toUpperCase())
    console.log(filtrarMaiorDeIdade)
}