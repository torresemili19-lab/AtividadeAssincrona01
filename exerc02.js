    const leia = require('readline-sync');

    let nota1, nota2, nota3, nota4

    nota1 = leia.questionFloat("adicione a primeira nota: ")
    nota2 = leia.questionFloat("Adicione a segunda nota:")
    nota3 = leia.questionFloat("Adicone a terceira nota:")
    nota4 = leia.questionFloat("Adicione a quarta nota:")

let media = (nota1 + nota2 + nota3 + nota4)/4

console.log("Sua media e: " + media)