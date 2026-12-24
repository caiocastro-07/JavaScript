function verificarPromocao(){
    var valorMedicamento = parseFloat(document.querySelector("#inPreco-medicamento").value);
    var nomeMedicamento = document.getElementById("inNome-medicamento").value;

    document.querySelector("#outNome-promocao").textContent = `Promoção de ${nomeMedicamento}`;
    document.querySelector("#desconto").textContent = `Leve dois por: R$ ${Math.floor(valorMedicamento * 2).toFixed(2)}`;
}   
