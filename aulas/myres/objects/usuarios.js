const usuarios = [
    { nome: "Ana",   role: "admin" },
    { nome: "Bruno", role: "user"  },
    { nome: "Carla", role: "admin" },
    { nome: "Diego", role: "user"  },
    { nome: "Eva",   role: "guest" },
    { nome: "Fábio", role: "admin" }
]
contarPorPropriedade(usuarios, "role")

function contarPorPropriedade(usuario, setor){
    let user = 0
    let admin = 0
    let guest = 0

    for (let i = 0; i < usuario.length; i++) {
        if(usuario[i].role === "admin"){
            admin++
        }else if(usuario[i].role === 'user'){
            user++
        }else {
            guest++
        }
    }
    const mensagem = imprimirMensagem(user, admin, guest)
    console.log(mensagem)

}
function imprimirMensagem(user, admin, guest){
    const mensagem = {
        user: user,
        admin: admin, 
        gust: guest,
    }
    return mensagem
}