const palavras = ['Olá', ' ', 'mundo', '!'];

const frase = palavras.reduce((acc, indice) => acc + indice);

console.log(frase); // "Olá mundo!"
