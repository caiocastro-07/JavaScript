
const strings = ['{"nome": "Ana"}', '{"idade": 25', '{"cidade": "SP"}'];


function converJson(strings){
    const resultados = JSON.stringify(strings);
    return resultados
}
/**
 * @param {String} strings objeto com nome idade e cidade
 */
try {
    console.log(converJson(strings))
    console.log(converJson(str))
}
catch(erro){
    console.log("não foi possivel converter o arqiuvo! tente novamente mais tarde.")
}
finally{
    console.log("Fim da operação.")
}


console.log("")
console.log("")
console.log("")

function dividirSeguro(a, b) {
    let resultado;
    try {
    if (b === 0) {
        throw new Error('Divisão por zero não permitida');
    }
    resultado = a / b;
    } catch (erro) {
    resultado = `Erro: ${erro.message}`;
    } finally {
    console.log('Operação finalizada');
    }
    
    return resultado;
}

console.log(dividirSeguro(10, 2)); // 5 + "Operação finalizada"
console.log(dividirSeguro(10, 0))