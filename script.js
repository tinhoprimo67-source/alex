// script.js

function validarFormulario(event) {
  // event é passado do onsubmit
  // vamos usar event para prevenir envio quando necessário
  const form = document.getElementById('cadastroForm');
  const nome = document.getElementById('nome');
  const email = document.getElementById('email');
  const senha = document.getElementById('senha');
  const confirmar = document.getElementById('confirmar');

  // Limpa estados visuais de erro anteriores
  [nome, email, senha, confirmar].forEach(el => el.classList.remove('input-error'));

  // Primeiro deixe o navegador executar validações HTML5:
  // checkValidity() retorna false se algum required/type/minlength falhar.
  if (!form.checkValidity()) {
    // Mostra quais campos estão inválidos com destaque visual
    [nome, email, senha, confirmar].forEach(el => {
      if (!el.checkValidity()) el.classList.add('input-error');
    });
    // Evita envio e permite que o navegador mostre mensagens nativas (se disponível)
    // previne envio e focamos no primeiro inválido
    event.preventDefault();
    const primeiroInvalido = [nome, email, senha, confirmar].find(el => !el.checkValidity());
    if (primeiroInvalido) primeiroInvalido.focus();
    return false;
  }

  // Regras personalizadas de senha:
  // mínimo 8 (já garantido por minlength), pelo menos 1 letra maiúscula e 1 número
  const temMaiuscula = /[A-Z]/.test(senha.value);
  const temNumero = /[0-9]/.test(senha.value);

  if (!temMaiuscula || !temNumero) {
    senha.classList.add('input-error');
    alert('A senha deve ter no mínimo 8 caracteres, incluindo pelo menos 1 letra maiúscula e 1 número.');
    event.preventDefault();
    senha.focus();
    return false;
  }

  // Confirmação de senha
  if (senha.value !== confirmar.value) {
    confirmar.classList.add('input-error');
    alert('As senhas não coincidem. Verifique e tente novamente.');
    event.preventDefault();
    confirmar.focus();
    return false;
  }

  // Tudo OK — mostra feedback de sucesso antes de permitir o envio
  alert('Cadastro realizado com sucesso!');
  // Se quiser evitar o envio e, por exemplo, tratar via AJAX, faria:
  // event.preventDefault(); // e depois enviar por fetch...
  // Aqui, permitimos o envio normal:
  return true;
}
