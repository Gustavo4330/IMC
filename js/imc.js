$(document).ready(function() {
    $("#calcular").click(function() {

        let peso = parseFloat($("#peso").val());
        let altura = parseFloat($("#altura").val());

        // Validação
        if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
            alert("Por favor, insira valores válidos para peso e altura.");
            return;
        }

        let imc = peso / (altura * altura);
        let classificacao = "";

        if (imc < 18.5) {
            classificacao = "Abaixo do peso";
        } else if (imc < 25) {
            classificacao = "Normal";
        } else if (imc < 30) {
            classificacao = "Sobrepeso";
        } else {
            classificacao = "Obesidade";
        }

        $("#pesoExibido").text(peso.toFixed(2));
        $("#alturaExibida").text(altura.toFixed(2));
        $("#imcValor").text(imc.toFixed(2));
        $("#classificacao").text(classificacao);

        $("#resultado").show();
    });
});