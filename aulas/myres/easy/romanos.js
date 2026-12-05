function main(romano) {
    const romanos = {
        'I': 1,
        'V': 5,
        'X': 10,
        'L': 50,
        'C': 100,
        'D': 500,
        'M': 1000,
    };

    let total = 0;
    for (let i = 0; i < romano.length; i++) {
        const atual = romanos[romano[i]];
        const proximo = romanos[romano[i + 1]];
        
        if (proximo && atual < proximo) {
            total += proximo - atual;
            i++; // Skip the next character
        } else {
            total += atual;
        }
    }
    return total;
}

console.log(main('XVI'))
console.log(main('XXI'))
console.log(main('IV'))