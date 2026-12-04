(function () {
  'use strict';

  const LANG_KEY = 'rk_portfolio_lang';
  const TODO_KEY = 'rk_portfolio_todos';

  const langEnBtn = document.getElementById('lang-en');
  const langJaBtn = document.getElementById('lang-ja');
  const todoForm = document.getElementById('todo-form');
  const todoInput = document.getElementById('todo-input');
  const todoList = document.getElementById('todo-list');
  const todoEmpty = document.getElementById('todo-empty');

  let currentLang = 'en';

  function storageGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (_) {
      return null;
    }
  }

  function storageSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (_) {
      // Ignore storage errors (e.g. private mode)
    }
  }

  /* Language toggle */
  function setLanguage(lang) {
    currentLang = lang === 'ja' ? 'ja' : 'en';
    document.documentElement.lang = currentLang;

    const translatable = document.querySelectorAll('[data-en][data-ja]');
    translatable.forEach(function (el) {
      el.textContent = el.getAttribute('data-' + currentLang);
    });

    if (langEnBtn && langJaBtn) {
      const isEn = currentLang === 'en';
      langEnBtn.classList.toggle('active', isEn);
      langJaBtn.classList.toggle('active', !isEn);
      langEnBtn.setAttribute('aria-pressed', String(isEn));
      langJaBtn.setAttribute('aria-pressed', String(!isEn));
    }

    if (todoInput) {
      todoInput.placeholder =
        currentLang === 'ja'
          ? '例: スマホのヘッダーを直す'
          : 'e.g. Fix the header on mobile';
    }

    storageSet(LANG_KEY, currentLang);
    renderTodos();
  }

  if (langEnBtn) {
    langEnBtn.addEventListener('click', function () {
      setLanguage('en');
    });
  }

  if (langJaBtn) {
    langJaBtn.addEventListener('click', function () {
      setLanguage('ja');
    });
  }

  /* TODO app */
  function loadTodos() {
    const raw = storageGet(TODO_KEY);
    if (!raw) return [];
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  let todos = loadTodos();

  function saveTodos() {
    storageSet(TODO_KEY, JSON.stringify(todos));
  }

  function renderTodos() {
    if (!todoList || !todoEmpty) return;

    todoList.innerHTML = '';

    if (todos.length === 0) {
      todoEmpty.hidden = false;
      return;
    }

    todoEmpty.hidden = true;
    const deleteLabel = currentLang === 'ja' ? '削除' : 'Delete';

    todos.forEach(function (item) {
      const li = document.createElement('li');
      if (item.done) {
        li.classList.add('done');
      }

      const label = document.createElement('label');
      label.className = 'todo-item-label';

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.checked = Boolean(item.done);
      checkbox.addEventListener('change', function () {
        item.done = checkbox.checked;
        saveTodos();
        renderTodos();
      });

      const text = document.createElement('span');
      text.className = 'todo-text';
      text.textContent = item.text;

      label.appendChild(checkbox);
      label.appendChild(text);

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'todo-delete';
      delBtn.textContent = deleteLabel;
      delBtn.setAttribute(
        'aria-label',
        deleteLabel + ': ' + item.text
      );
      delBtn.addEventListener('click', function () {
        todos = todos.filter(function (t) {
          return t.id !== item.id;
        });
        saveTodos();
        renderTodos();
      });

      li.appendChild(label);
      li.appendChild(delBtn);
      todoList.appendChild(li);
    });
  }

  if (todoForm && todoInput) {
    todoForm.addEventListener('submit', function (event) {
      event.preventDefault();
      const text = todoInput.value.trim();
      if (!text) return;

      todos.push({
        id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        text: text,
        done: false
      });

      saveTodos();
      todoInput.value = '';
      todoInput.focus();
      renderTodos();
    });
  }

  /* Initialize */
  const savedLang = storageGet(LANG_KEY);
  setLanguage(savedLang === 'ja' ? 'ja' : 'en');
})();
