// Home page — interatividade e estado de autenticação

const LOGOUT_ICON = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`;

function getInitials(nome) {
  const partes = nome.trim().split(/\s+/);
  if (partes.length === 1) return partes[0].substring(0, 2).toUpperCase();
  return (partes[0][0] + partes[partes.length - 1][0]).toUpperCase();
}

function renderUserPill(usuario) {
  const initials = getInitials(usuario.nome);
  const firstName = usuario.nome.trim().split(/\s+/)[0];

  const pill = document.createElement('div');
  pill.className = 'user-pill';
  pill.innerHTML = `
    <div class="user-avatar">${initials}</div>
    <span class="user-name">${firstName}</span>
    <button class="user-logout" title="Sair da conta" id="btnLogout">${LOGOUT_ICON}</button>
  `;

  pill.querySelector('#btnLogout').addEventListener('click', () => {
    encerrarSessao();
    window.location.reload();
  });

  return pill;
}

document.addEventListener('DOMContentLoaded', () => {

  const navActions = document.querySelector('.navbar-actions');

  if (estaLogado()) {
    const usuario = obterUsuario();
    if (usuario) {
      if (navActions) {
        navActions.innerHTML = '';
        navActions.appendChild(renderUserPill(usuario));
      }

      // Mobile: substitui link "Entrar" pelo pill no menu
      const mobileEntrar = document.querySelector('.navbar-mobile-menu .mobile-entrar')?.closest('li');
      if (mobileEntrar) {
        const initials = getInitials(usuario.nome);
        const firstName = usuario.nome.trim().split(/\s+/)[0];

        const li = document.createElement('li');
        li.innerHTML = `
          <div class="mobile-user">
            <div class="mobile-user-info">
              <div class="user-avatar">${initials}</div>
              <span class="mobile-user-name">${firstName}</span>
            </div>
            <button class="mobile-logout" id="btnMobileLogout">
              ${LOGOUT_ICON} Sair
            </button>
          </div>
        `;
        li.querySelector('#btnMobileLogout').addEventListener('click', () => {
          encerrarSessao();
          window.location.reload();
        });
        mobileEntrar.replaceWith(li);
      }
    }
  }


  const btnHamburger = document.getElementById('btnHamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  if (btnHamburger && mobileMenu) {
    btnHamburger.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      btnHamburger.classList.toggle('open', isOpen);
      btnHamburger.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        btnHamburger.classList.remove('open');
      });
    });
  }
});
