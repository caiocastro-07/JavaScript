function main(string, substring, posicao) {
    const  arrayString = string.split('');

    for (let i = 0; i <= string.length; i ++){
        if (posicao.includes(i)){
            arrayString.splice(i, 0, substring + ' ');
        }

    }
    return arrayString.join('');

}

console.log(main('capaz utiliza as capsulas emengia', 'de', [6, 27]))