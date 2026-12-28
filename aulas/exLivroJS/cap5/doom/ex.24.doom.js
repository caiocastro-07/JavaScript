frm.addEventListener("submit", (e) => {
    e.preventDefault()
    const num = Number(frm.inNum.value)
    const fruta = frm.inFruta.value

    let respo = ''
    for (let i = 0; i < num; i++) {
        if (i !== 0) {
            respo+= ' * ' + fruta;
        } else {
            respo += fruta
        } 
    }
    resp.innerText = respo
})