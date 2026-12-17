
const usuario = { nome: "Ana", idade: 25, cidade: "SP" }
const atualizacao = { idade: 26, profissao: "Dev", cidade: "RJ" }
mesclarObjetos(usuario, atualizacao)

function mesclarObjetos(usuario, atualizacao){
    const resultado = {}
    for (const chave in usuario){
        resultado[chave] = usuario[chave]
    }
    for (const chave in atualizacao) {
        resultado[chave] = atualizacao[chave]
    }

    return resultado
}
console.log(mesclarObjetos(usuario, atualizacao))
console.log(Object.assign({}, usuario, atualizacao));

