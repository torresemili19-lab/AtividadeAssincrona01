const leia = require('readline-sync')

let n1, n2, n3, n4 

n1 = leia.questionFloat("Adicione um valor: ")

n2 = leia.questionFloat("Adicione mais um valor: ")

n3 = leia.questionFloat("Adicone um outro valor: ")

n4 = leia.questionFloat("Prometo que é o ultimo valor: ")

let diferenca = (n1 * n2) - (n3 * n4)

console.log("A diferença entre os produto é" + diferenca)