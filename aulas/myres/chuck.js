function chuck(numero) {
    let i = 0

    while (numero > i) {
        if (i = 0) {
            process.stdout.write("chuck")
        } else {
            process.stdout.write("-chuck")
        }
        
        numero -= 1
    }
}

console.log(chuck(4))