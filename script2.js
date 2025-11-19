// QUESTÃO 1
function q1() {
    let A = Number(document.getElementById("q1_a").value);
    let B = Number(document.getElementById("q1_b").value);
    let C = Number(document.getElementById("q1_c").value);

    let soma = A + B;

    let msg = soma < C ? "Sim, A + B é menor que C." : "Não, A + B NÃO é menor que C.";
    document.getElementById("q1_result").innerText = msg;
}

// QUESTÃO 2
function q2() {
    let n = Number(document.getElementById("q2_num").value);
    let msg = n % 2 === 0 ? "O número é PAR." : "O número é ÍMPAR.";
    document.getElementById("q2_result").innerText = msg;
}

// QUESTÃO 3
function q3() {
    let A = Number(document.getElementById("q3_a").value);
    let B = Number(document.getElementById("q3_b").value);

    let C;
    if (A === B) C = A + B;
    else C = A * B;

    document.getElementById("q3_result").innerText = `Resultado: ${C}`;
}

// QUESTÃO 4
function q4() {
    let n = Number(document.getElementById("q4_n").value);
    let resultado = n >= 0 ? n * 2 : n * 3;

    document.getElementById("q4_result").innerText = `Resultado: ${resultado}`;
}

// QUESTÃO 5
function q5() {
    let n = Number(document.getElementById("q5_n").value);
    let resultado = n % 2 === 0 ? n + 5 : n + 8;

    document.getElementById("q5_result").innerText = `Resultado: ${resultado}`;
}

// QUESTÃO 6
function q6() {
    let h = Number(document.getElementById("q6_altura").value);
    let sexo = document.getElementById("q6_sexo").value;

    let pesoIdeal;

    if (sexo === "M") {
        pesoIdeal = (72.7 * h) - 58;
    } else {
        pesoIdeal = (62.1 * h) - 44.7;
    }

    document.getElementById("q6_result").innerText =
        `Peso ideal: ${pesoIdeal.toFixed(2)} kg`;
}

// QUESTÃO 7
function q7() {
    let peso = Number(document.getElementById("q7_peso").value);
    let altura = Number(document.getElementById("q7_altura").value);

    let imc = peso / (altura * altura);

    let condicao = "";
    if (imc < 18.5) condicao = "Abaixo do peso";
    else if (imc < 25) condicao = "Peso normal";
    else if (imc < 30) condicao = "Acima do peso";
    else condicao = "Obeso";

    document.getElementById("q7_result").innerHTML =
        `IMC: ${imc.toFixed(2)}<br>Condição: ${condicao}`;
}
