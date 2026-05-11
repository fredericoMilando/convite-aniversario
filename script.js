const envelope = document.getElementById("envelope");
const button = document.getElementById("confirmBtn");
const input = document.getElementById("nameInput");
const message = document.getElementById("message");
const success = document.getElementById("successScreen");
const hint = document.getElementById("hintText");

// abrir envelope
envelope.addEventListener("click", () => {
  envelope.classList.add("open");
});

// enviar dados
button.addEventListener("click", async () => {

  const name = input.value.trim();

  if (!name) {
    message.textContent = "Escreve o nome completo";
    return;
  }

  button.innerText = "A enviar...";
  button.disabled = true;
  message.textContent = "";

  try {

    const res = await fetch(
      "https://script.google.com/macros/s/AKfycbw4D6U4vH0n10v369VnOKSoIPpXOtbCUPgDhTMiuC-k1id23ZhvWDlaeONU_sUuNUY/exec",
      {
        method: "POST",
        headers: {
          "Content-Type": "text/plain;charset=utf-8"
        },
        body: JSON.stringify({ name })
      }
    );

    const text = await res.text();
    const result = JSON.parse(text);

    // ❌ já existe
    if (result.status === "exists") {
      message.textContent = "Este nome já foi registado.";
      button.innerText = "Confirmar presença";
      button.disabled = false;
      return;
    }

    // ❌ limite
    if (result.status === "limit") {
      message.textContent = "Vagas esgotadas.";
      button.innerText = "ESGOTADO";
      return;
    }

    // sucesso
    envelope.classList.remove("open");

    setTimeout(() => {
      success.classList.add("active");
      hint.style.display = "none";
    }, 600);

  } catch (err) {

    console.error(err);

    message.textContent = "Erro ao enviar";
    button.disabled = false;
    button.innerText = "Confirmar presença";
  }

});