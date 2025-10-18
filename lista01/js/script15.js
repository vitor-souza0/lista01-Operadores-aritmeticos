let idade1 = Number(prompt("Digite a idade da 1º pessoa"))
let idade2 = Number(prompt("Digite a idade da 2º pessoa"))
let idade3 = Number(prompt("Digite a idade da 3º pessoa"))

let SomaIdade = idade1 + idade2 + idade3
let media = SomaIdade / 3

alert(`A media de idades das três pessoas são ${media.toFixed(2)}`)