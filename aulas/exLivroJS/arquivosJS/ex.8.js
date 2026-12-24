    var mostrarPagar = document.querySelector("#resp-valor-a-pagar");
    mostrarPagar.addEventListener('click', calcularValor);

    function calcularValor(){
        var valorMin = document.querySelector('#valor-15min').value;
        var usoCliente = document.querySelector('#tempo-de-uso').value;
        var total = 0
        while (usoCliente > 0){
            total += Number(valorMin)
            usoCliente -= 15
        }
        document.querySelector('#resp-valor-a-pagar').textContent  = `Total a pagar: R$${total}`
    }