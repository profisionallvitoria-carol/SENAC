function numeroParImpar(){
    //Leia um número. Se o resto da divisão por 2 (% 2) for igual a 0, escreva "Número par". Senão, escreva "Número ímpar".

    let numero = Number(prompt("Digite um número: "));

    if (numero % 2 === 0) {
        alert("O número " + numero + " é par.");
        console.log("O número " + numero + " é par.");
    }else{
        alert("O número " + numero + " é ímpar.");
        console.log("O número " + numero + " é ímpar.");
    }
    alert("Sistema finalizado!");
    console.log("Sistema finalizado!");

}

numeroParImpar();