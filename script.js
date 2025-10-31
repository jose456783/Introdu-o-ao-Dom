function somar(){
    let num1 = document.getElementById("val1").value;
    let num2 = documnet.getElementById("val2").value;

    let soma = parseFloat (num1) + (num2);

    document.getElementById("Resultado").innerText=soma;
}