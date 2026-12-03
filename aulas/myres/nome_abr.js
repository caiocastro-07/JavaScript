function abr(nome){
    const names = nome.split(" ")
    let iniciais = '' 
    for (let i = 0; i < names.length - 1; i++) {
        iniciais += `${names[i][0]}.` + " "
        
    }

    return `${names[names.length - 1].toUpperCase()}, ${iniciais.toUpperCase()}`
}

console.log(abr("Caio ALves Castro"))
console.log(abr("ariana ALves PEREIRA Castro"))
console.log(abr("Ayla alVes CAstro"))
console.log(abr("CARlOS JoSe Da SILVA castro"))
