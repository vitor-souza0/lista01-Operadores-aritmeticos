let produto = prompt("Digite o nome do protudo: ")
let preco =Number(prompt("digite o preço do protudo")) 
let desconto = preco *0.10
let precoDesconto = preco - desconto
alert(`o produto ${produto} e do valor ${preco}, sairá por ${precoDesconto.toFixed(2)} com um desconto de 10%`)