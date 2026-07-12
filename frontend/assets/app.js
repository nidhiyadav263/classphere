// ClassSphere - Frontend App Logic
const socket = io();

// Chatbox Manager
class Chatbox {
  constructor() {
    this.chatbox = document.getElementById('chatbox');
    this.messages = document.getElementById('chatbox-messages');
    this.form = document.getElementById('chatbox-form');
    this.input = document.getElementById('chatbox-input');
    this.toggle = document.getElementById('chatbox-toggle');
    this.close = document.getElementById('chatbox-close');

    if (!this.chatbox) return; // Not on this page

    this.init();
  }

  init() {
    // Close button
    if (this.close) {
      this.close.addEventListener('click', () => this.toggle_chatbox());
    }

    // Toggle button
    if (this.toggle) {
      this.toggle.addEventListener('click', () => this.toggle_chatbox());
    }

    // Form submission
    if (this.form) {
      this.form.addEventListener('submit', (e) => this.send_message(e));
    }

    // Socket listeners
    socket.on('chat message', (msg) => this.add_message(msg, false));

    // Welcome message
    this.add_message('👋 Welcome to ClassSphere Chat! How can we help?', false);
  }

  send_message(e) {
    e.preventDefault();
    if (!this.input.value.trim()) return;

    const msg = this.input.value;
    this.add_message(msg, true);
    socket.emit('chat message', msg);
    this.input.value = '';
  }

  add_message(text, is_user = false) {
    const div = document.createElement('div');
    div.className = `chatbox-message ${is_user ? 'user' : 'bot'}`;
    div.innerHTML = `<span class="chatbox-message-text">${text}</span>`;
    this.messages.appendChild(div);
    this.messages.scrollTop = this.messages.scrollHeight;
  }

  toggle_chatbox() {
    this.chatbox.classList.toggle('closed');
  }
}

// Password toggle
document.querySelectorAll('[data-password-toggle]').forEach(btn => {
  btn.addEventListener('click', function() {
    const input = document.querySelector(this.dataset.passwordToggle);
    const is_password = input.type === 'password';
    input.type = is_password ? 'text' : 'password';
    this.textContent = is_password ? 'Hide' : 'Show';
    this.setAttribute('aria-pressed', !is_password);
  });
});

// Initialize chatbox on page load
document.addEventListener('DOMContentLoaded', () => {
  new Chatbox();
});
