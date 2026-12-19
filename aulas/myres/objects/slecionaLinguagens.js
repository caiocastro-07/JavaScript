const usuarios = [
    { nome: "Ana",   interesses: ["js", "react", "node"] },
    { nome: "Bruno", interesses: ["react", "python", "docker"] },
    { nome: "Carla", interesses: ["js", "vue", "css"] }
]

const interesses = todosInteresses(usuarios)
console.log(interesses)


function todosInteresses(usuarios){
    const listaInteresses = [...new Set(
        usuarios.flatMap(u => u.interesses)
    )].sort()
    return listaInteresses
}