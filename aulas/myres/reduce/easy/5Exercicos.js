// encontrar menor numero de uma lista

const numeros = [8, 3, 12, 1, 9, 5];

const menor = numeros.reduce((acc, indice) => {
    const menor = Math.min(acc, indice)
    return menor
});

console.log(menor); // 1
//=================================================================
// ver quantas string tem mais de 5 letras
// podemos comparar o length de cada string que o indice passa
const palavras = ['casa', 'javascript', 'sol', 'programação', 'lua', 'computador'];

const qtdLongas = palavras.reduce((acc, indice) => {
    return indice.length > 5 ? acc + 1 : acc
}, 0);

console.log(qtdLongas); // 3
//=================================================================
// temos uma constante que é um objeto e devemos somar o total do atributo valor
const produtos = [
    { nome: 'Mouse', preco: 50 },
    { nome: 'Teclado', preco: 120 },
    { nome: 'Monitor', preco: 800 }
];

const total = produtos.reduce((acc, indice) => {
    return acc + indice.preco
}, 0);

console.log(total)
//=================================================================
const texto = 'olá';

const invertido = texto.split('').reverse().join('');   

console.log(invertido)
//=================================================================
const frase = 'javascript';

const vogais = frase.split('').reduce((acc, letra) => {
    const l = letra.toLowerCase();
    if ('aeiou'.includes(l)) {
    acc[l] = acc[l] + 1;
    }
    return acc;
}, { a: 0, e: 0, i: 0, o: 0, u: 0 });

console.log(vogais); // { a: 2, e: 1, i: 1, o: 0, u: 0 }
//=================================================================
const valores= [-3, 7, -1, 5, 0, -8, 2];

const qtdPositivos = valores.reduce((acc, indice) => {
    return indice > 0 ? acc + 1 : acc
}, 0);

console.log(qtdPositivos);
//=================================================================

const numerosDois = [1, 2, 3, 4, 5, 6, 7, 8, 9];

const somaImpares = numerosDois.reduce((acc, indice) => {
    return indice % 2 !== 0 ? acc+1 : acc
}, 0);

console.log(somaImpares);
//=================================================================
const nomes = ['Ana', 'Beatriz', 'João', 'Roberto', 'Lu'];

const maisLongo = nomes.reduce((acc, nome) =>
    nome.length > acc.length ? nome : acc, nomes[0]);

console.log(maisLongo)
//================================================================
const names = ['Ana', 'Bruno', 'Amanda', 'Carlos', 'André', 'Beatriz'];

const comA = verificaA(names)
function verificaA(names){
    const nomesComA =[]
    for (let i = 0; i < names.length; i ++){
        if (names[i][0] === "A"){
            nomesComA.push(names[i])
        }
    }
    return nomesComA

}

console.log(comA)