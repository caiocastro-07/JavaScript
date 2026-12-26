    var promocao = document.querySelector("#verificar-promocao")
    promocao.addEventListener("click", VerificarPromocao)

    function VerificarPromocao(){
        var nomeProduto = document.querySelector("#produto").value;
        var precoPreco = document.querySelector("#valor-do-produto").value;
        var terceiroProduto = precoPreco / 2

        document.querySelector("#promocao").textContent = `${(nomeProduto)} - Promoção Leve 3 por ${(precoPreco * 2) + terceiroProduto}`
        document.querySelector("#terceiro-produto").textContent = `O Terceiro produto sai por: R$${(terceiroProduto)}`
    }