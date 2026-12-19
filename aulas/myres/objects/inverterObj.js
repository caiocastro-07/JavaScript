const configuracoes = {
    tema: "escuro",
    idioma: "pt-BR",
    notificacoes: "ativadas"
}
const newInvertObeject = inverterObjeto(configuracoes)

console.log(newInvertObeject)
function inverterObjeto(configuracoes){
    const objInvertido = {

    }
    for (const [chave, valor] of Object.entries(configuracoes)) {
        objInvertido[valor] = chave
    }
    return objInvertido
}