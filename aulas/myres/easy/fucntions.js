function execute(taskName, callback){
    console.log("executando a tarefa: ", taskName)

    callback()
}

function callback(){
    console.log("tarefa finalizada.")
}

execute('Download do arquivo...', callback)

execute("Upload do arquivo... ", function(){
    console.log("Função de callback com uma função anonima")
})
execute("analisanod arquivo...", () => {
    console.log("segura tuas telha e as galinha pia é hoje que esse teu barraco avoa KKKKK")
})