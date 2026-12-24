    var calcular = document.querySelector("#butao-calcular")
    calcular.addEventListener("click", calcularConsumo)

    function calcularConsumo(){
        var valorPorkg = document.querySelector("#valor-por-kg").value;
        var totalConsumido = document.querySelector("#consumido").value;
        var ValorASerPago = (totalConsumido / 1000) * valorPorkg

        document.querySelector("#consumo-total").textContent = `Valor a Pagar: ${(ValorASerPago).toFixed(2)}`
    }