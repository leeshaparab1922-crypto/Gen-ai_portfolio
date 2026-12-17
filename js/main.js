import { initTheme } from './theme.js';
import { renderPortfolio } from './render.js';
import { initNavigation, initContactForm } from './nav.js';
import { initMotion } from './motion.js';
import { initChatbot } from './chat.js';

function bootstrap() {
  document.documentElement.classList.add('js-ready');
  initTheme();
  renderPortfolio();
  initNavigation();
  initContactForm();
  initMotion();
  initChatbot();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}
