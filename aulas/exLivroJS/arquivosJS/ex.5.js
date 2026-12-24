

function verificarPromocao(){
    var nomeModelo = document.querySelector("#entrada-modelo-veiculo").value;
    var precoVeiculo = document.querySelector("#valor-veiculo").value;
    var entrada = precoVeiculo / 2;
    document.querySelector("#promocao-modelo").textContent = nomeModelo;
    document.querySelector('#entrada-veiculo').textContent = entrada.toFixed(2);
    document.querySelector('#parcelas').textContent = `+ 12x de R$${((precoVeiculo - entrada) / 12).toFixed(2)}`;
}
var mostrarPromocao = document.querySelector('#butao-promocao');
mostrarPromocao.addEventListener("click", verificarPromocao);