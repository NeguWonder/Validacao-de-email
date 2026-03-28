document.getElementById("enviar").addEventListener("click", function (event) {
  event.preventDefault();

  let emailDigitado = document.getElementById("email").value;
  let mensagem = document.getElementById("mensagem");

  if (validarEmail(emailDigitado)) {
    mensagem.textContent = "E-mail válido!";
    mensagem.style.color = "green";
  } else {
    mensagem.textContent = "E-mail inadequado. Verifique o formato.";
    mensagem.style.color = "red";
  }
});

function validarEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}
