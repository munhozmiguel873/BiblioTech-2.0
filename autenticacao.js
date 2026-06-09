const STORAGE_KEY = 'usuarios';

function carregarUsuarios() {
  const raw = localStorage.getItem(STORAGE_KEY);

  if (!raw) {
    return [];
  }

  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function salvarUsuarios(usuarios) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(usuarios));
}

function mostrarErro(selector, mensagem) {
  const elemento = document.querySelector(selector);

  if (elemento) {
    elemento.textContent = mensagem;
  }
}

function initLogin() {
  const form = document.querySelector('#login-form');

  if (!form) {
    return;
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    mostrarErro('#login-error', '');

    const email = document.querySelector('#login-email').value.trim();
    const senha = document.querySelector('#login-password').value;

    const usuarios = carregarUsuarios();

    const usuarioValido = usuarios.find(
      usuario =>
        usuario.email === email &&
        usuario.senha === senha
    );

    if (!usuarioValido) {
      mostrarErro('#login-error', 'Email ou senha inválidos.');
      return;
    }

    const tipoUsuario = usuarioValido.tipo || 'cliente';
    sessionStorage.setItem(
      'usuarioLogado',
      JSON.stringify({
        id: usuarioValido.id,
        nome: usuarioValido.nome,
        email: usuarioValido.email,
        tipo: tipoUsuario
      })
    );

    if (tipoUsuario === 'cliente') {
      window.location.href = 'leitor.html';
    } else if (tipoUsuario === 'admin') {
      window.location.href = 'admin.html';
    } else {
      window.location.href = 'dashboard.html';
    }
  });
}

function initCadastro() {
  const form = document.querySelector('#register-form');

  if (!form) {
    return;
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    mostrarErro('#register-error', '');

    const nome = document.querySelector('#register-name').value.trim();
    const email = document.querySelector('#register-email').value.trim();
    const senha = document.querySelector('#register-password').value;

    const usuarios = carregarUsuarios();

    const emailExiste = usuarios.some(
      usuario =>
        usuario.email.toLowerCase() === email.toLowerCase()
    );

    if (emailExiste) {
      mostrarErro(
        '#register-error',
        'Já existe um usuário com esse email.'
      );
      return;
    }

    const tipo = document.querySelector('#register-role')?.value || 'cliente';

    const novoUsuario = {
      id: Date.now(),
      nome,
      email,
      senha,
      tipo
    };

    usuarios.push(novoUsuario);

    salvarUsuarios(usuarios);

    alert('Cadastro realizado com sucesso!');

    window.location.href = 'index.html';
  });
}

function init() {
  initLogin();
  initCadastro();
}

init();