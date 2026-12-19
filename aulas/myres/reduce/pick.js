const usuario = {
    id: 1,
    nome: "Ana",
    email: "ana@email.com",
    senha: "123456",
    role: "admin"
}
const pickObject = pick(usuario, ["nome", "email", "role", "inexistente"])
console.log(pickObject)
function pick(usuario, chaves){
    const newObject = {}

    for (const chave of chaves){
        if (chave in usuario){
            newObject[chave] = usuario[chave]
        }
    }
    return newObject
}