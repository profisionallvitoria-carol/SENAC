function descontoProduto() {
    //Leia o preço de um produto. Se o preço for maior que R$ 100,00, aplique desconto de 10% e mostre o valor final.

    let preco = Number(prompt("Digite o preço do produto: "));
    let desconto = 0;
    let precoFinal = 0;

    if (preco > 100) {
        desconto = preco * 0.10;
        precoFinal = preco - desconto;
        alert("O preço final com desconto é: R$ " + precoFinal);
        console.log("O preço final do produto com desconto é: R$ " + precoFinal);
    } else{
        (preco <= 100)
        alert("O preço do produto é R$ " + preco + " e não tem desconto.");
        console.log("O preço do produto é R$ " + preco + " e não tem desconto.");
    }
    
    alert("Sistema finalizado!");
    console.log("Sistema finalizado!");

}

descontoProduto();