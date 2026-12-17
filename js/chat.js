/**
 * Floating Gemini portfolio assistant widget.
 * Renders all assistant and user messages strictly as plain text (textContent).
 */
import { PORTFOLIO_DATA } from './data.js';

const { chatbot } = PORTFOLIO_DATA;
const MAX_LENGTH = chatbot.maxMessageLength || 500;
const MAX_HISTORY = chatbot.maxHistoryMessages || 8;
const REQUEST_TIMEOUT_MS = 22000;

export function initChatbot() {
  const toggleBtn = document.getElementById('chat-toggle');
  const closeBtn = document.getElementById('chat-close');
  const panel = document.getElementById('chat-panel');
  const messagesEl = document.getElementById('chat-messages');
  const suggestionsEl = document.getElementById('chat-suggestions');
  const form = document.getElementById('chat-form');
  const input = document.getElementById('chat-input');
  const sendBtn = document.getElementById('chat-send');
  const counterEl = document.getElementById('chat-counter');

  if (!toggleBtn || !closeBtn || !panel || !messagesEl || !form || !input || !sendBtn) {
    return;
  }

  /** @type {Array<{role: 'user' | 'model', text: string}>} */
  const history = [];
  let isBusy = false;
  let hasGreeted = false;

  const scrollToBottom = () => {
    messagesEl.scrollTop = messagesEl.scrollHeight;
  };

  const appendMessage = (roleClass, text) => {
    const bubble = document.createElement('div');
    bubble.className = `chat-msg ${roleClass}`;
    bubble.textContent = text;
    messagesEl.appendChild(bubble);
    scrollToBottom();
    return bubble;
  };

  const showTypingIndicator = () => {
    const bubble = document.createElement('div');
    bubble.className = 'chat-msg chat-msg-bot';
    bubble.setAttribute('aria-label', 'Assistant is typing');
    const dots = document.createElement('span');
    dots.className = 'typing-dots';
    dots.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 3; i += 1) {
      dots.appendChild(document.createElement('span'));
    }
    bubble.appendChild(dots);
    messagesEl.appendChild(bubble);
    scrollToBottom();
    return bubble;
  };

  const updateCounter = () => {
    if (counterEl) {
      counterEl.textContent = `${input.value.length}/${MAX_LENGTH}`;
    }
  };

  const autoResize = () => {
    input.style.height = 'auto';
    input.style.height = `${Math.min(input.scrollHeight, 110)}px`;
  };

  const setBusy = (busy) => {
    isBusy = busy;
    sendBtn.disabled = busy;
    input.disabled = busy;
  };

  const renderSuggestions = () => {
    if (!suggestionsEl) return;
    suggestionsEl.replaceChildren();
    for (const question of chatbot.suggestedQuestions) {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'suggestion-chip';
      chip.textContent = question;
      chip.addEventListener('click', () => {
        if (isBusy) return;
        submitMessage(question);
      });
      suggestionsEl.appendChild(chip);
    }
    suggestionsEl.hidden = false;
  };

  const openChat = () => {
    panel.hidden = false;
    toggleBtn.setAttribute('aria-expanded', 'true');
    toggleBtn.hidden = true;

    if (!hasGreeted) {
      appendMessage('chat-msg-bot', chatbot.greeting);
      renderSuggestions();
      hasGreeted = true;
    }

    input.focus();
  };

  const closeChat = () => {
    panel.hidden = true;
    toggleBtn.hidden = false;
    toggleBtn.setAttribute('aria-expanded', 'false');
    toggleBtn.focus();
  };

  const submitMessage = async (rawText) => {
    const text = String(rawText || '').trim();
    if (!text || isBusy) return;

    if (text.length > MAX_LENGTH) {
      appendMessage(
        'chat-msg-error',
        `Please keep messages under ${MAX_LENGTH} characters.`,
      );
      return;
    }

    if (suggestionsEl) {
      suggestionsEl.hidden = true;
    }

    appendMessage('chat-msg-user', text);
    input.value = '';
    autoResize();
    updateCounter();
    setBusy(true);

    const typingNode = showTypingIndicator();
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    const historySnapshot = history.slice(-MAX_HISTORY);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: historySnapshot,
        }),
        signal: controller.signal,
      });

      let payload = null;
      try {
        payload = await response.json();
      } catch {
        payload = null;
      }

      typingNode.remove();

      if (!response.ok) {
        const errorText =
          (payload && typeof payload.error === 'string' && payload.error) ||
          (response.status === 429
            ? 'Too many requests right now. Please wait a minute and try again.'
            : `Sorry, the assistant could not respond right now. You can reach Sanika at ${PORTFOLIO_DATA.profile.email}.`);
        appendMessage('chat-msg-error', errorText);
        return;
      }

      const reply =
        payload && typeof payload.reply === 'string' ? payload.reply.trim() : '';

      if (!reply) {
        appendMessage(
          'chat-msg-error',
          `Received an empty reply. Please try rephrasing your question or email ${PORTFOLIO_DATA.profile.email}.`,
        );
        return;
      }

      appendMessage('chat-msg-bot', reply);
      history.push({ role: 'user', text });
      history.push({ role: 'model', text: reply });
      if (history.length > MAX_HISTORY) {
        history.splice(0, history.length - MAX_HISTORY);
      }
    } catch (error) {
      typingNode.remove();
      const message =
        error && error.name === 'AbortError'
          ? 'The request timed out. Please try again in a moment.'
          : `Unable to reach the chat service right now. Please try again later or contact Sanika at ${PORTFOLIO_DATA.profile.email}.`;
      appendMessage('chat-msg-error', message);
    } finally {
      window.clearTimeout(timeoutId);
      setBusy(false);
      input.focus();
    }
  };

  toggleBtn.addEventListener('click', openChat);
  closeBtn.addEventListener('click', closeChat);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !panel.hidden) {
      closeChat();
    }
  });

  input.addEventListener('input', () => {
    if (input.value.length > MAX_LENGTH) {
      input.value = input.value.slice(0, MAX_LENGTH);
    }
    autoResize();
    updateCounter();
  });

  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      submitMessage(input.value);
    }
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    submitMessage(input.value);
  });

  updateCounter();
}
