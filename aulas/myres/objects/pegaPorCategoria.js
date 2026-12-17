const produtos = [
    { nome: "Notebook", categoria: "Eletrônicos", preco: 3500 },
    { nome: "Camiseta", categoria: "Roupas", preco: 80 },
    { nome: "Mouse", categoria: "Eletrônicos", preco: 120 },
    { nome: "Calça", categoria: "Roupas", preco: 150 },
    { nome: "Monitor", categoria: "Eletrônicos", preco: 900 }
]


const roupas = arrayRoupas(produtos)
const eletronicos = arrayEletronios(produtos)
const obj = novoObj(roupas, eletronicos)
console.log(obj)

function novoObj(roupas, eletronico){
    const newObject = {
        Eletronicos: eletronico,
        Roupas: roupas
    }
    return newObject
}

function arrayEletronios(produtos){
    const eletronico =  []
    for (let i = 0; i < produtos.length; i++) {
        if (produtos[i].categoria === "Eletrônicos"){
            eletronico.push(produtos[i].nome)
        }
    }
    return eletronico
}

function arrayRoupas(produtos){
    const roupas =  []
    for (let i = 0; i < produtos.length; i++) {
        if(produtos[i].categoria === "Roupas"){
            roupas.push(produtos[i].nome)
        }
    }
    return roupas
}