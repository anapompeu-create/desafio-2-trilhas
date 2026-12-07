const form = document.querySelector("form");
const nomeInput = document.getElementById("nome");
const dataNascimentoInput = document.getElementById("dataNascimento");
const cpfInput = document.getElementById("cpf");
const sexoInput = document.getElementById("sexo");
const emailInput = document.getElementById("email");
const telefoneInput = document.getElementById("telefone");
const aceiteInput = document.getElementById("aceite");

// 1. Máscara automática para CPF (000.000.000-00)
if (cpfInput) {
  cpfInput.addEventListener("input", function (e) {
    let valor = e.target.value.replace(/\D/g, "").slice(0, 11);
    valor = valor.replace(/(\d{3})(\d)/, "$1.$2");
    valor = valor.replace(/(\d{3})(\d)/, "$1.$2");
    valor = valor.replace(/(\d{3})(\d{1,2})$/, "$1-$2");
    e.target.value = valor;
  });
}

// 2. Máscara automática para Telefone ((00) 00000-0000)
if (telefoneInput) {
  telefoneInput.addEventListener("input", function (e) {
    let valor = e.target.value.replace(/\D/g, "").slice(0, 11);
    if (valor.length > 10) {
      valor = valor.replace(/^(\d{2})(\d{5})(\d{4}).*/, "($1) $2-$3");
    } else if (valor.length > 6) {
      valor = valor.replace(/^(\d{2})(\d{4})(\d{0,4}).*/, "($1) $2-$3");
    } else if (valor.length > 2) {
      valor = valor.replace(/^(\d{2})(\d{0,5})/, "($1) $2");
    } else if (valor.length > 0) {
      valor = valor.replace(/^(\d*)/, "($1");
    }
    e.target.value = valor;
  });
}
// Máscara automática para Data de nascimento (DD/MM/AAAA)
if (dataNascimentoInput) {
  dataNascimentoInput.addEventListener("input", function (e) {
    let valor = e.target.value.replace(/\D/g, "").slice(0, 8);

    if (valor.length > 4) {
      e.target.value =
        valor.slice(0, 2) + "/" + valor.slice(2, 4) + "/" + valor.slice(4);
    } else if (valor.length > 2) {
      e.target.value = valor.slice(0, 2) + "/" + valor.slice(2);
    } else {
      e.target.value = valor;
    }
  });
}

// Funções para mostrar e limpar erros na tela
function mostrarErro(campo, mensagem) {
  if (!campo) return;
  campo.classList.add("campo-invalido");
  const container = campo.parentElement;
  let spanErro = container.querySelector(".mensagem-erro");
  if (!spanErro) {
    spanErro = document.createElement("span");
    spanErro.className = "mensagem-erro";
    container.appendChild(spanErro);
  }
  spanErro.textContent = mensagem;
}

function limparErro(campo) {
  if (!campo) return;
  campo.classList.remove("campo-invalido");
  const spanErro = campo.parentElement.querySelector(".mensagem-erro");
  if (spanErro) {
    spanErro.remove();
  }
}

// Funções de validação
function validarCPF(cpf) {
  const numeros = cpf.replace(/\D/g, "");
  if (numeros.length !== 11 || /^(\d)\1{10}$/.test(numeros)) {
    return false;
  }

  let soma = 0;
  for (let i = 0; i < 9; i++) {
    soma += Number(numeros[i]) * (10 - i);
  }
  let resto = (soma * 10) % 11;
  if (resto === 10 || resto === 11) resto = 0;
  if (resto !== Number(numeros[9])) return false;

  soma = 0;
  for (let i = 0; i < 10; i++) {
    soma += Number(numeros[i]) * (11 - i);
  }
  resto = (soma * 10) % 11;
  if (resto === 10 || resto === 11) resto = 0;
  return resto === Number(numeros[10]);
}

function validarEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function validarTelefone(telefone) {
  const digitos = telefone.replace(/\D/g, "");
  return digitos.length === 10 || digitos.length === 11;
}

function validarDataNascimento(dataStr) {
  if (!dataStr) return false;

  const partes = dataStr.trim().split("/");
  if (partes.length !== 3) return false;

  const dia = Number(partes[0]);
  const mes = Number(partes[1]);
  const ano = Number(partes[2]);

  if (
    partes[0].length !== 2 ||
    partes[1].length !== 2 ||
    partes[2].length !== 4
  ) {
    return false;
  }

  if (!Number.isInteger(dia) || !Number.isInteger(mes) || !Number.isInteger(ano)) {
    return false;
  }

  if (mes < 1 || mes > 12 || dia < 1 || dia > 31 || ano < 1900) {
    return false;
  }

  const data = new Date(ano, mes - 1, dia);
  if (
    data.getFullYear() !== ano ||
    data.getMonth() !== mes - 1 ||
    data.getDate() !== dia
  ) {
    return false;
  }

  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  data.setHours(0, 0, 0, 0);

  return data <= hoje;
}


// Limpa o erro automaticamente quando o utilizador corrige o campo
[nomeInput, dataNascimentoInput, cpfInput, sexoInput, emailInput, telefoneInput, aceiteInput].forEach((campo) => {
  if (campo) {
    campo.addEventListener("input", () => limparErro(campo));
    campo.addEventListener("change", () => limparErro(campo));
  }
});

// Validação no envio do formulário
if (form) {
  form.setAttribute("novalidate", true);

  form.addEventListener("submit", function (event) {
    let temErro = false;

    if (nomeInput && nomeInput.value.trim().length < 3) {
      mostrarErro(nomeInput, "Informe seu nome completo.");
      temErro = true;
    } else {
      limparErro(nomeInput);
    }

    if (dataNascimentoInput && !validarDataNascimento(dataNascimentoInput.value)) {
      mostrarErro(dataNascimentoInput, "Data de nascimento inválida.");
      temErro = true;
    } else {
      limparErro(dataNascimentoInput);
    }

    if (cpfInput && !validarCPF(cpfInput.value)) {
      mostrarErro(cpfInput, "CPF inválido.");
      temErro = true;
    } else {
      limparErro(cpfInput);
    }

    if (sexoInput && !sexoInput.value) {
      mostrarErro(sexoInput, "Selecione uma opção.");
      temErro = true;
    } else {
      limparErro(sexoInput);
    }

    if (emailInput && !validarEmail(emailInput.value)) {
      mostrarErro(emailInput, "E-mail inválido.");
      temErro = true;
    } else {
      limparErro(emailInput);
    }

    if (telefoneInput && !validarTelefone(telefoneInput.value)) {
      mostrarErro(telefoneInput, "Telefone inválido (informe DDD + número).");
      temErro = true;
    } else {
      limparErro(telefoneInput);
    }

    if (aceiteInput && !aceiteInput.checked) {
      mostrarErro(aceiteInput, "Você precisa aceitar os termos para continuar.");
      temErro = true;
    } else {
      limparErro(aceiteInput);
    }

    if (temErro) {
      event.preventDefault();
    }
  });

  // Limpa os erros também se clicar em "Cancelar"
  form.addEventListener("reset", function () {
    [nomeInput, dataNascimentoInput, cpfInput, sexoInput, emailInput, telefoneInput, aceiteInput].forEach(limparErro);
  });
}
