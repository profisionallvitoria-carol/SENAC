function comparacaoDoisNumeros() {
    //Leia dois números e escreva: "Primeiro maior", "Segundo maior" ou "Números iguais".

    let num1 = Number(prompt("Digite o primeiro número: "));
    let num2 = Number(prompt("Digite o segundo número: "));

    if (num1 > num2) {
        alert("Primeiro número é maior.");
        console.log("Primeiro número é maior.");

    } else if (num2 > num1) {
    alert("Segundo número é maior.");
    console.log("Segundo número é maior.");

    } else {
        alert("Os números são iguais.");
    console.log("Os números são iguais.");
    }

    alert("Sistema finalizado!");
    console.log("Sistema finalizado!");
}

comparacaoDoisNumeros();