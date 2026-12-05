def conta_letra(nome: str):
    igual = True

    for i in nome: #vai percorrer o nome


        if i in nome: # se a letra estiver nome nome verifica quantas vezes aparece na frase

            if nome.count(i) % 2 != 0: # verifica se a quantidade é par
                igual = False
                
        if igual == False:
            break


    return "n" if igual == False else "s"

        


def main():
    nome = input().lower().replace(' ', "")

    print(conta_letra(nome))
main()

