function mediaEscolar() {
    //Leia a média de um aluno. Se for maior ou igual a 6, escreva "Aprovado". Senão, escreva "Reprovado".

    let media = Number(prompt("Digite a média do aluno: "));
    if (media >= 6){
        alert("O aluno foi aprovado");
        console.log("O aluno foi aprovado.");
    }else{
        alert("O aluno foi reprovado");
        console.log("O aluno foi reprovado");
    }
    alert("Sistema finalizado!");
    console.log("Sistema finalizado!");

}

mediaEscolar();
