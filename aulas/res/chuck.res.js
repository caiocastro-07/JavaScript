function chuck(numero) {
    if (numero === 0) {
        return ''
    } if (numero === 1) {
        return 'chuck'
    } else {
        return 'chuck-' + chuck(numero - 1)
    }
}

console.log(chuck(4))