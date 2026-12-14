function maiorNumero() {
    //Leia três números diferentes e imprima o maior deles.

    let num1 = Number(prompt("Digite o primeiro número: "));
    let num2 = Number(prompt("Digite o segundo número: "));
    let num3 = Number(prompt("Digite o terceiro número: "));
    let maior = 0;

    if (num1 > num2 && num1 > num3) {
        maior = num1;
    } else if (num2 > num1 && num2 > num3) {
        maior = num2;
    } else {
        maior = num3;
    }
    alert("O maior número é: " + maior);
    console.log("O maior número é: " + maior);

    alert("Fim do programa!");
    console.log("Fim do programa!");
}

maiorNumero();