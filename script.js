
    const input = document.getElementById("palpite");
    const btnChutar = document.getElementById("btnChutar");
    const btnRestart = document.getElementById("btnRestart");
    const mensagem = document.getElementById("mensagem");
    const tentativas = document.getElementById("tentativas");



    let numeroSecreto;
    let tentativasRestantes = 10;


    function iniciarJogo() {

    numeroSecreto = Math.floor(Math.random() * 100) + 1;
    tentativasRestantes = 10;

    document.getElementById("mensagem").textContent = "";
    document.getElementById("tentativas").textContent =
        "Tentativas restantes: " + tentativasRestantes;

    document.getElementById("palpite").value = "";

    input.value = "";
    input.disabled = false;

    btnChutar.disabled = false;
    btnRestart.style.display = "none";

    console.log("Número secreto:", numeroSecreto); // DEBUG
    }


    btnChutar.addEventListener("click", () => {
    const palpite = Number(input.value);

    if (!palpite || palpite < 1 || palpite > 100) {
        mensagem.textContent = "Digite um número entre 1 e 100.";
        return;
    }

    tentativasRestantes--;

    if (palpite === numeroSecreto) {
        mensagem.textContent = "🎉 Você acertou!";
        finalizarJogo();
        return;
    }

    if (palpite < numeroSecreto) {
        mensagem.textContent = "📈 O número secreto é maior.";
    } else {
        mensagem.textContent = "📉 O número secreto é menor.";
    }

    tentativas.textContent = `Tentativas restantes: ${tentativasRestantes}`;

    if (tentativasRestantes === 0) {
        mensagem.textContent = `😢 Você perdeu! O número era ${numeroSecreto}`;
        finalizarJogo();
    }

    input.value = "";
    input.focus();
    });


    function finalizarJogo() {
    input.disabled = true;
    btnChutar.disabled = true;
    btnRestart.style.display = "block";
    }


    btnRestart.addEventListener("click", iniciarJogo);


    iniciarJogo();
