/**
 * script.js — Galerie Produits
 * Conçu avec l'aide de ChatGPT & DeepSeek
 *
 * Fonctionnalités :
 *  - Bascule thème clair / foncé avec persistance localStorage
 *  - Animation d'apparition des cartes au scroll (IntersectionObserver)
 *  - Filtres par catégorie avec re-animation
 */

/* ============================================================
   1. BASCULE DE THÈME
   ============================================================ */

const themeToggle = document.getElementById('themeToggle');
const toggleIcon  = document.getElementById('toggleIcon');
const html        = document.documentElement;

/**
 * Applique un thème et met à jour l'icône.
 * @param {string} theme - 'light' ou 'dark'
 */
function applyTheme(theme) {
  html.setAttribute('data-theme', theme);
  toggleIcon.textContent = theme === 'dark' ? '🌙' : '☀️';
  localStorage.setItem('theme', theme);
}

// Restaure le thème sauvegardé (ou 'light' par défaut)
const savedTheme = localStorage.getItem('theme') || 'light';
applyTheme(savedTheme);

// Écoute le clic sur le toggle
themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  applyTheme(current === 'dark' ? 'light' : 'dark');
});

/* ============================================================
   2. ANIMATION D'APPARITION AU SCROLL
   ============================================================ */

const cards = document.querySelectorAll('.card');

/**
 * Déclenche l'animation fadeUp sur une carte.
 * Le délai échelonné crée un effet de cascade.
 * @param {Element} card
 * @param {number} index
 */
function animateCard(card, index) {
  setTimeout(() => {
    card.classList.add('visible');
  }, index * 120);
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      animateCard(entry.target, i);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

cards.forEach(card => observer.observe(card));

/* ============================================================
   3. FILTRES PAR CATÉGORIE
   ============================================================ */

const filterBtns = document.querySelectorAll('.filter-btn');

/**
 * Affiche ou masque une carte selon le filtre actif,
 * puis rejoue son animation d'apparition.
 * @param {Element} card
 * @param {boolean} visible
 * @param {number} index
 */
function toggleCard(card, visible, index) {
  if (visible) {
    card.style.display = '';
    // Force un reflow pour relancer l'animation CSS
    card.classList.remove('visible');
    void card.offsetWidth;
    setTimeout(() => card.classList.add('visible'), index * 120);
  } else {
    card.style.display = 'none';
  }
}

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Met à jour le bouton actif
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    let visibleIndex = 0;

    cards.forEach(card => {
      const match = filter === 'all' || card.dataset.category === filter;
      toggleCard(card, match, match ? visibleIndex++ : 0);
    });
  });
});
