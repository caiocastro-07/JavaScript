class EstoqueProduto {
    #quantidade;

    constructor(nome, quantidadeInicial) {
    this.nome = nome;
    this.#quantidade = quantidadeInicial;
  }

    get mostraQuantidade() {
    return "Olá! Temos no estoque " + this.#quantidade + " unidades de " + this.nome + ".";
  }

    set aumentaOuDiminue(valor) {
    // Como 'valor' já pode ser negativo (ex: -34), usamos '+' para testar o resultado final
    if (this.#quantidade + valor < 0) {
        console.log("Valor inválido! O estoque não pode ficar negativo.");
    } else {
        this.#quantidade += valor;
        console.log("O estoque atual é de: " + this.#quantidade);
    }
  }
}

const estoque = new EstoqueProduto("Mouse Gamer", 10);

// Lendo o GET (sem parênteses!)
console.log(estoque.mostraQuantidade); // Olá! Temos no estoque 10 unidades de Mouse Gamer.

// Alterando via SET (usando sinal de '=', sem parênteses!)
estoque.aumentaOuDiminue = -34;        // Valor inválido! O estoque não pode ficar negativo.
estoque.aumentaOuDiminue = -4;         // O estoque atual é de: 6
estoque.aumentaOuDiminue = 15;         // O estoque atual é de: 21

console.log(estoque.mostraQuantidade); // Olá! Temos no estoque 21 unidades de Mouse Gamer.