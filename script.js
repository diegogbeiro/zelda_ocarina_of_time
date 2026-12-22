document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  const navTabs = document.querySelectorAll('.nav-tab');
  const tabPanels = document.querySelectorAll('.tab-panel');
  const jumpButtons = document.querySelectorAll('[data-jump]');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const charCards = document.querySelectorAll('.char-card');
  const progressBar = document.getElementById('progressBar');

  const isMobile = () => window.matchMedia('(max-width: 768px)').matches;

  // Alterna a aba ativa e rola suavemente no celular
  function openTab(tabId, shouldScroll = false) {
    navTabs.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tabId);
    });

    tabPanels.forEach((panel) => {
      panel.classList.toggle('active', panel.id === tabId);
    });

    // Fecha o menu hambúrguer no mobile
    mainNav.classList.remove('open');
    menuToggle.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');

    // Rola suavemente até a seção clicada no mobile (ou via botão do hero)
    if (shouldScroll || isMobile()) {
      const target = document.getElementById(tabId);
      if (target) {
        const headerOffset = 84;
        const topPosition = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
        window.scrollTo({ top: topPosition, behavior: 'smooth' });
      }
    }
  }

  // Botão hambúrguer
  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.classList.toggle('open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Clique nas abas do menu
  navTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      openTab(tab.dataset.tab, isMobile());
    });
  });

  // Botões "Começar Leitura" e "Abrir Detonado" no Hero
  jumpButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      openTab(btn.dataset.jump, true);
    });
  });

  // Filtro de personagens por núcleo
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      charCards.forEach((card) => {
        const match = filter === 'todos' || card.dataset.group === filter;
        card.classList.toggle('hidden', !match);
      });
    });
  });

  // Indicador de progresso de leitura
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = `${progress}%`;
  });
});
