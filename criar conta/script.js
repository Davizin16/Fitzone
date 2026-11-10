document.addEventListener("DOMContentLoaded", function () {
  const formulario = document.getElementById("form-criarConta");

  const nome = document.getElementById("nome");
  const idade = document.getElementById("idade");
  const email = document.getElementById("email");
  const senha = document.getElementById("senha");
  const confSenha = document.getElementById("confSenha");
  const verSenha = document.getElementById("ver-senha");

  const campos = formulario.querySelectorAll("input");

  // Encontra a mensagem de erro do campo correspondente
  function obterMensagem(campo) {
    return campo.closest(".campo").querySelector(".MSG-Erro");
  }

  // Mostra o erro e destaca o input
  function exibirErro(campo, mensagem) {
    const mensagemErro = obterMensagem(campo);

    mensagemErro.textContent = mensagem;
    mensagemErro.style.display = "block";
    campo.classList.add("input-erro");
  }

  // Limpa os erros anteriores
  function limparErros() {
    formulario.querySelectorAll(".MSG-Erro").forEach(function (mensagem) {
      mensagem.textContent = "";
      mensagem.style.display = "none";
    });

    formulario.querySelectorAll(".input-erro").forEach(function (campo) {
      campo.classList.remove("input-erro");
    });
  }

  // Valida os campos obrigatórios
  function validarObrigatorios() {
    let valido = true;

    campos.forEach(function (campo) {
      if (campo.value.trim() === "") {
        exibirErro(campo, "Este campo é obrigatório.");
        valido = false;
      }
    });

    return valido;
  }

  // Valida o formato do email
  function validarEmail() {
    if (email.value.trim() !== "" && !email.validity.valid) {
      exibirErro(email, "Introduz um email válido.");
      return false;
    }

    return true;
  }

  // Verifica a idade
  function verificarIdade() {
    if (idade.value === "") {
      return false;
    }

    const hoje = new Date();
    const nascimento = new Date(idade.value + "T00:00:00");

    if (nascimento > hoje) {
      exibirErro(idade, "A data de nascimento não pode ser futura.");
      return false;
    }

    let anos = hoje.getFullYear() - nascimento.getFullYear();

    const aindaNaoFezAnos =
      hoje.getMonth() < nascimento.getMonth() ||
      (hoje.getMonth() === nascimento.getMonth() &&
        hoje.getDate() < nascimento.getDate());

    if (aindaNaoFezAnos) {
      anos--;
    }

    if (anos < 18) {
      exibirErro(idade, "Tens de ter pelo menos 18 anos.");
      return false;
    }

    return true;
  }

  // Verifica o tamanho da senha
  function validarSenha() {
    if (senha.value !== "" && senha.value.length < 8) {
      exibirErro(senha, "A senha deve ter pelo menos 8 caracteres.");
      return false;
    }

    return true;
  }

  // Compara as duas senhas
  function compararSenhas() {
    if (
      senha.value !== "" &&
      confSenha.value !== "" &&
      senha.value !== confSenha.value
    ) {
      exibirErro(confSenha, "As senhas não coincidem.");
      return false;
    }

    return true;
  }

  // Remove o erro do campo quando a pessoa começa a corrigir
  campos.forEach(function (campo) {
    campo.addEventListener("input", function () {
      campo.classList.remove("input-erro");

      const mensagem = obterMensagem(campo);
      mensagem.textContent = "";
      mensagem.style.display = "none";
    });
  });

  // Mostra ou esconde a senha
  verSenha.addEventListener("click", function () {
    const estaEscondida = senha.type === "password";

    senha.type = estaEscondida ? "text" : "password";
    verSenha.textContent = estaEscondida ? "🙈" : "👁";
    verSenha.setAttribute(
      "aria-label",
      estaEscondida ? "Esconder senha" : "Mostrar senha",
    );
  });

  // Validação ao clicar em Cadastrar
  formulario.addEventListener("submit", function (event) {
    // Impede o recarregamento enquanto não existe envio para um servidor
    event.preventDefault();

    limparErros();

    // Executa todas as validações, mesmo quando uma falha
    const obrigatoriosValidos = validarObrigatorios();
    const emailValido = validarEmail();
    const idadeValida = verificarIdade();
    const senhaValida = validarSenha();
    const senhasCoincidem = compararSenhas();

    const formularioValido =
      obrigatoriosValidos &&
      emailValido &&
      idadeValida &&
      senhaValida &&
      senhasCoincidem;

    if (formularioValido) {
      alert("Formulário validado com sucesso! ");
    }
  });
});
