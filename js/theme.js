const THEME_KEY = 'portfolio-theme';

function applyTheme(theme) {
  const root = document.documentElement;
  root.setAttribute('data-theme', theme);

  const meta = document.getElementById('meta-theme-color');
  if (meta) {
    meta.setAttribute('content', theme === 'dark' ? '#0E1113' : '#F6F4EF');
  }

  const toggle = document.getElementById('theme-toggle');
  if (toggle) {
    const isDark = theme === 'dark';
    toggle.setAttribute('aria-pressed', String(isDark));
    toggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
  }
}

export function initTheme() {
  const current =
    document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  applyTheme(current);

  const toggle = document.getElementById('theme-toggle');
  if (toggle) {
    toggle.addEventListener('click', () => {
      const next =
        document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try {
        window.localStorage.setItem(THEME_KEY, next);
      } catch {
        // Ignore storage errors (private browsing or disabled storage).
      }
    });
  }

  const media = window.matchMedia('(prefers-color-scheme: dark)');
  media.addEventListener('change', (event) => {
    let hasExplicitChoice = false;
    try {
      const saved = window.localStorage.getItem(THEME_KEY);
      hasExplicitChoice = saved === 'dark' || saved === 'light';
    } catch {
      hasExplicitChoice = false;
    }
    if (!hasExplicitChoice) {
      applyTheme(event.matches ? 'dark' : 'light');
    }
  });
}
