const numeros = [ 1, 2, 3, 4, 5 , 6, 7, 8, 9, 10]

const quantidadeDePares = numeros.reduce((acc, indice) => {
    return indice % 2 === 0 ? acc + 1 : acc
}, 0)
console.log(quantidadeDePares)

const numeros02 = [1, 23, 7, 0, 1, 11, 12];

const maiorQueDez = numeros02.reduce((acc, indice) => {
    return indice > 10 ? acc + indice : acc;
}, 0);

console.log(maiorQueDez);

const palavras = ['Olá', ' ', 'mundo', '!'];

const frase = palavras.reduce((acc, indice) => acc + indice);

console.log(frase); // "Olá mundo!"


const nomes = ['Ana', 'Bruno', 'Carla', 'Diego'];

const inicias = nomes.reduce((acc, indice) => {
    return acc + indice[0]
}, '');

console.log(inicias); // "ABCD"

const valores = [10, 20, 30, 40];

const soma = valores.reduce((acc, indice) => { return acc += indice}, 0)
const media = soma / valores.length

console.log(media); // 2


const arrays = [[1, 2], [3, 4], [5, 6]];

const achatado = arrays.reduce((acc, arr) => {
    return acc.concat(arr)
});

console.log(achatado); // [1, 2, 3, 4, 5, 6]
