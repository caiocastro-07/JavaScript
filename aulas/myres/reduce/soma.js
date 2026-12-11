const numeros = [1, 2, 3, 5, 62, 9]

const soma = numeros.reduce((acc, i) => acc + i, 0)

const fruta = ['maçã', 'banana', 'maçã', 'laranja', 'banana', 'maçã']

const ocorrencia = fruta.reduce((acc /* varivavel que comeca em 0 */, fruta /*indice que percorre o array */) => {
    acc[fruta] = (acc[fruta] || 0) + 1;
    return acc;
}, {});

const usuarios = [
    { nome: 'Ana', ativo: true,  tags: ['js', 'react'] },
    { nome: 'Bruno', ativo: false, tags: ['python'] },
    { nome: 'Carla', ativo: true,  tags: ['js', 'node', 'ts'] },
    { nome: 'Diego', ativo: true,  tags: ['go'] }
];

function usuariosAtivos(usuarios){
    const linguagens = []
    const Ativos = usuarios.filter(p => p.ativo === true)

    for (let i = 0; i < Ativos.length; i++){
        if (usuarios[2][i] in linguagens){ continue }
        else { linguagens.push(usuarios[2][i])}
    }
    return linguagens
}

console.log(ocorrencia)

console.log(soma)

console.log(usuariosAtivos(usuarios))
const tagsUnicas = [...usuarios
    .filter(u => u.ativo)
    .reduce((acc, u) => {
    u.tags.forEach(tag => acc.add(tag));
    return acc;
    }, new Set())];
console.log(tagsUnicas)