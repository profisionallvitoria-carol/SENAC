function calculandoBonus(){
    //Leia o salário de um funcionário. Se menor que R$ 2.000,00, calcule bônus de 20%. Senão, calcule bônus de 10%. Mostre o salário final.

    let salario = Number(prompt("Digite o salário do funcionário: "));
    let bonus = 0;
    let salarioFinal = 0;

    if (salario < 2000) {
        bonus = salario * 0.2;
    } else {
        bonus = salario * 0.1;
    }
    salarioFinal = salario + bonus;
    alert("O salário final do funcionário com bônus é: R$ " + salarioFinal);
    console.log("O salário final do funcionário com bônus é: R$ " + salarioFinal);
}

calculandoBonus();