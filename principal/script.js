/*================================================================
BOTAO PARA IR PARA A PAGINA DE LOGIN
=================================================================*/

const botoes = document.querySelectorAll(".Escolher-plano");

botoes.forEach(function (botao) {
  botao.addEventListener("click", function () {
    window.location.href = "../login/index.html";
  });
});
