    function main(livros){
        const disponiveis = verificaDiponiveis(livros)
        console.log("1 - Livros disponiveis: ", disponiveis.map(dispo => dispo.id))

        const genero = verificaGenero(livros)
        console.log("2 - Livros de Fantasia: ", genero.map(g => g.id))

        const paginas = contaPaginas(livros)
        console.log("3 - Livros com mais de 300 páginas: ", paginas.map(pag => pag.id))

        const antigos = maisAntigos(livros)
        console.log("4 - Livros mais antigos: ", antigos.map(a => a.id))

        const populares = maisPopulares(livros)
        console.log("5 - Livros mais populares: ", populares.map(p => p.id))

        const indisponiveis = Indiponiveis(livros)
        console.log("6 - Indiponiveis no momento: ", indisponiveis.map(i => i.id))

        const indisponiveisPaginas = Paginasindisponiveis(indisponiveis.map(i => i.paginas))
        
        console.log('7 - indisponiveis com menos de 200 paginas: ', indisponiveisPaginas.map(i => i.id))

    }

    const livros = [
        { id: 1, titulo: "O Senhor dos Anéis", autor: "J.R.R. Tolkien", genero: "Fantasia", paginas: 1216, ano: 1954, disponivel: true, emprestimos: 45 },
        { id: 2, titulo: "1984", autor: "George Orwell", genero: "Ficção Científica", paginas: 328, ano: 1949, disponivel: true, emprestimos: 78 },
        { id: 3, titulo: "Dom Casmurro", autor: "Machado de Assis", genero: "Romance", paginas: 256, ano: 1899, disponivel: false, emprestimos: 32 },
        { id: 4, titulo: "O Hobbit", autor: "J.R.R. Tolkien", genero: "Fantasia", paginas: 310, ano: 1937, disponivel: true,  emprestimos: 56 },
        { id: 5, titulo: "Clean Code", autor: "Robert Martin", genero: "Tecnologia", paginas: 464, ano: 2008, disponivel: true, emprestimos: 23 },
        { id: 6, titulo: "A Revolução dos Bichos", autor: "George Orwell", genero: "Ficção Científica", paginas: 112, ano: 1945, disponivel: false, emprestimos: 41 },
        { id: 7, titulo: "O Pequeno Príncipe", autor: "Antoine de Saint-Exupéry", genero: "Infantil", paginas: 96, ano: 1943, disponivel: true, emprestimos: 89 },
        { id: 8, titulo: "Cem Anos de Solidão", autor: "Gabriel García Márquez", genero: "Realismo Mágico", paginas: 417, ano: 1967, disponivel: true, emprestimos: 28 },
        { id: 9, titulo: "Design Patterns", autor: "Gang of Four", genero: "Tecnologia", paginas: 395, ano: 1994, disponivel: false, emprestimos: 15 },
        { id: 10, titulo: "Harry Potter e a Pedra Filosofal", autor: "J.K. Rowling", genero: "Fantasia", paginas: 264, ano: 1997, disponivel: true, emprestimos: 102 },
    ];

    main(livros)
    function Indiponiveis(livros){
        const livrosIndisponiveis = livros.filter(i => i.disponivel === false)
        return livrosIndisponiveis
    }

    function maisPopulares(livros){
        const LivrosPopulares = livros.filter(p => p.emprestimos > 35)
        return LivrosPopulares
    }

    function maisAntigos(livros){
        const livrosAntigos = livros.filter(a => a.ano < 1940)
        return livrosAntigos
    }

    function contaPaginas(livros){
        const quantidadeDePaginas = livros.filter(pag => pag.paginas > 300)
        return quantidadeDePaginas
    }

    function verificaDiponiveis(livros){
        const livrosDisponiveis = livros.filter(dispo => dispo.disponivel === true)
        return livrosDisponiveis
    }

    function verificaGenero(livros){
        const fantasiaDiponiveis = livros.filter(g => g.genero === "Fantasia")
        return fantasiaDiponiveis
    }

    function Paginasindisponiveis(indiponiveis){
        const indiponiveisMenos200Pag = indiponiveis.filter(p => p > 200)
        return indiponiveisMenos200Pag 
    }