function converter() {
    var nomeFilme = document.querySelector("#film-title").value
    var tempoFilme = document.querySelector('#duracao-filme').value

    document.querySelector("#film-name").textContent = nomeFilme
    document.querySelector('#convertido').textContent = `${Math.floor(tempoFilme / 60).toFixed(0)} horas(s)  ${(tempoFilme % 60)} minuto(s) `
}
var mostrar = document.querySelector("#mostrar")
mostrar.addEventListener("click", converter)

/**
 * Esse código registra um ouvinte de clique no elemento com id #mostrar, para que a função converter seja executada sempre que o   usuário clicar nele.

    Primeira linha: querySelector seleciona o elemento HTML e guarda na variável mostrar.
    Segunda linha: addEventListener liga o evento "click" à função — sem parênteses, pois a função é passada como referência    (callback), não invocada imediatamente. ⁠
    Na prática: nada acontece até o clique; o navegador chama converter automaticamente quando isso ocorre. ⁠
 */