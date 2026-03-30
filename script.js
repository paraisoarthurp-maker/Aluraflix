const html = document.documentElement;
const toggleBtn = document.getElementById('theme-toggle');
const storageKey = 'netflix-theme';

const applyTheme = theme => {
  html.setAttribute('data-theme', theme);
  if (toggleBtn) {
    toggleBtn.textContent = theme === 'dark' ? '☀️ Tema claro' : '🌙 Tema escuro';
  }
  localStorage.setItem(storageKey, theme);
};

const initTheme = () => {
  const saved = localStorage.getItem(storageKey);
  if (saved === 'dark' || saved === 'light') {
    applyTheme(saved);
    return;
  }
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(prefersDark ? 'dark' : 'light');
};

if (toggleBtn) {
  toggleBtn.addEventListener('click', () => {
    const current = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(current);
  });
}

initTheme();

// Armazenar perfil ativo no localStorage
document.addEventListener('DOMContentLoaded', () => {
  const profileLinks = document.querySelectorAll('.profile-link');
  
  profileLinks.forEach(link => {
    link.addEventListener('click', (event) => {
      const nomePerfil = link.getAttribute('data-perfil-nome');
      const imagemPerfil = link.getAttribute('data-perfil-imagem');
      
      if (nomePerfil && imagemPerfil) {
        localStorage.setItem('perfilAtivoNome', nomePerfil);
        localStorage.setItem('perfilAtivoImagem', imagemPerfil);
      }
    });
  });
});