let altura = Number(prompt("Digite sua altura em metros (ex: 1.75):"));
let peso = Number(prompt("Digite seu peso em kg (ex: 70):"));

let imc = peso / (altura * altura);
alert("Com a altura de " + altura + "m e peso de " + peso + "kg, seu IMC é: " + imc.toFixed(2));
