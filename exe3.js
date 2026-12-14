function vericacaoMaioridade(){
//3.Leia a idade de uma pessoa. Se for maior ou igual a 18, escreva "Maior de idade".

let nome = (prompt("Digite seu nome: "));
let idade = Number(prompt("Digite sua idade: "));

if (idade >= 18) {
    alert("Você é maior de idade, " + nome + " você tem " + idade + " anos.");
    console.log("Você é maior de idade: " + nome + " você tem " + idade + " anos.");
} else {
    alert("Você não é maior de idade, " + nome + " você tem " + idade + " anos.");
    console.log("Você não é maior de idade:" + nome + " você tem" + idade + " anos.");
}

alert("Sistema finalizado!");
console.log("Sistema finalizado!");

}

vericacaoMaioridade();