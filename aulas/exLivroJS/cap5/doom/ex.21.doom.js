const frm = document.querySelector('form')
const resp = document.querySelector('pre')

frm.addEventListener("submit", (e) => {
    e.preventDefault()
    let respo = ''
    const numero = Number(frm.numero-tabuada.value)
    for (let i = 1; i < 10; i++) {
        respo += numero + " x " + i + " = " + (numero * i) + '\n'         
    }
    resp.innerText = respo
})