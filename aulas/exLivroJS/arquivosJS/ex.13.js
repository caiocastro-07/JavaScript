const frm = document.querySelector("form")
const resp1 = document.querySelector("#outResp-1")
const resp2 = document.querySelector("#outResp-2")
const resp3 = document.querySelector("#outResp-3")

frm.addEventListener("submit", (e) => {
    e.preventDefault()
    const saque = Number(frm.inSaque.value);
    if (saque % 10 !== 0){
        alert("Valoe insdiponivel! notas: 100, 50, 10")
        frm.inSaque.focus()
        return
    }
    const notasCem = Math.floor(saque/ 100)
    let restoSaque = saque % 100
    const notasCinquenta = Math.floor(restoSaque / 50)
    restoSaque = restoSaque % 50
    const notasDez = Math.floor(restoSaque / 10)

    if (notasCem > 0) {                      // exibe as notas se houver
    resp1.innerText = `Notas de R$ 100: ${notasCem}`
    }
    if (notasCinquenta > 0) {
    resp2.innerText = `Notas de R$ 50: ${notasCinquenta}`
    }
    if (notasDez > 0) {
    resp3.innerText = `Notas de R$ 10: ${notasDez}`
    }
})
