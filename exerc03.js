const leia = require('readline-sync')

let Salario, Adicional, Horas, Desconto

Salario = leia.questionFloat("Adicione seu salario:")

Adicional = leia.questionFloat("Adicione seu adicional noturno:")

Horas = leia.questionFloat("Adicione suas Horas Extras:")

Desconto = leia.questionFloat("Adicione seus descontos:")

let SalarioLiquido = Salario + Adicional + (Horas * 5) - Desconto

console.log("seu salario liquido é " + SalarioLiquido)