const amigos =[
    {nome: "mairia", idade: 23},
    {nome: "meire", idade: 20},
    {nome: "joana", idade: 21},
]

const amigos2 = amigos.map(aux => ({nome: aux.nome, nascimento: 2026 - aux.idade}))

for (const amigo of amigos2){
    console.log(`${amigo.nome} nasceu em: ${amigo.nascimento}`)
}

const some = amigos.reduce((acc, amigo) => acc + amigo.idade, 0)
const todos = amigos.reduce((acc, amigo) => acc + amigo.nome + " ", "")

console.log(some)
console.log(todos)

const numeros = [10, 15, 67, 99, -100]
const max = numeros.reduce((a, b) => Math.max(a, b), 0)
console.log(max)