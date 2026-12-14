function classificacaoTemperatura() {
    //Leia a temperatura em graus Celsius e classifique: maior que 30 → "Muito quente"; entre 20 e 30 → "Agradável"; menor que 20 → "Frio".

    let temperatura = Number(prompt("Digite a temperatura: "));

    if (temperatura > 30) {
        alert ("A temperatura esta muito quente.");
        console.log("A temperatura esta muito quente.");
    } else if (temperatura >= 20 && temperatura <= 30) {
        alert ("A temperatura esta agradável.");
        console.log("A temperatura esta agradável.");
    } else {
        alert ("A temperatura esta fria.");
        console.log("A temperatura esta fria.");
    }
    alert("Sistema finalizado!");
    console.log("Sistema finalizado!");
}

classificacaoTemperatura();