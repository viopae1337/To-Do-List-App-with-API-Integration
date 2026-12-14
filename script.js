const todoForm = document.querySelector('#todo-form');
const todoInput = document.querySelector('#todo-input');
const addTodoBtn = document.querySelector('#add-todo');
const todoBoxEl = document.querySelector('#todo-box');
const todoListEl = document.querySelector('#todo-list');
const todoCountEl = document.querySelector('#todo-count');
const todoEmptyEl = document.querySelector('#todo-empty');
const todoLoadingEl = document.querySelector('#todo-loading');
const clearCompletedBtn = document.querySelector('#clear-completed');
const refreshBtn = document.querySelector('#refresh-todos');
const filterBtns = document.querySelectorAll('.filter-btn');
const toast = document.querySelector('#toast');

const STORAGE_KEY = 'todo-list-app-tasks';
const API_URL = 'https://dummyjson.com/todos';

let todos = [];
let filter = 'all';
let nextLocalId = -1;
let toastTimer = null;

function loadTodos() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : null;
  } catch (error) {
    console.error('Could not load saved tasks:', error);
    return null;
  }
}

function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('show'), 1800);
}

function getFilteredTodos() {
  if (filter === 'active') return todos.filter((todo) => !todo.completed);
  if (filter === 'completed') return todos.filter((todo) => todo.completed);
  return todos;
}

function updateCount() {
  const left = todos.filter((todo) => !todo.completed).length;
  todoCountEl.textContent = `${left} left`;
}

function renderTodos() {
  todoListEl.textContent = '';
  const visible = getFilteredTodos();
  todoEmptyEl.hidden = visible.length !== 0;
  updateCount();

  visible.forEach((todo) => {
    const item = document.createElement('li');
    item.className = 'todo-item';
    if (todo.completed) item.classList.add('is-completed');

    const checkbox = document.createElement('button');
    checkbox.type = 'button';
    checkbox.className = 'todo-checkbox';
    checkbox.setAttribute('aria-label', todo.completed ? 'Mark task as active' : 'Mark task as completed');
    checkbox.setAttribute('aria-pressed', String(todo.completed));
    checkbox.innerHTML = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>';
    checkbox.addEventListener('click', () => toggleTodo(todo.id));

    const text = document.createElement('span');
    text.className = 'todo-text';
    text.textContent = todo.todo;

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'remove-todo';
    removeBtn.setAttribute('aria-label', `Remove task: ${todo.todo}`);
    removeBtn.title = 'Remove task';
    removeBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2m-9 0 1 14h8l1-14M10 10v6M14 10v6"/></svg>';
    removeBtn.addEventListener('click', () => removeTodo(todo.id));

    item.append(checkbox, text, removeBtn);
    todoListEl.append(item);
  });
}

function toggleTodo(id) {
  todos = todos.map((todo) =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo
  );
  saveTodos();
  renderTodos();
}

function removeTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);
  saveTodos();
  renderTodos();
  showToast('Task removed');
}

function addTodo(text) {
  const todo = {
    id: nextLocalId--,
    todo: text,
    completed: false,
  };
  todos.unshift(todo);
  saveTodos();
  renderTodos();
}

function clearCompleted() {
  const hadCompleted = todos.some((todo) => todo.completed);
  if (!hadCompleted) return;

  todos = todos.filter((todo) => !todo.completed);
  saveTodos();
  renderTodos();
  showToast('Completed tasks cleared');
}

function setFilter(value) {
  filter = value;
  filterBtns.forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.filter === value);
  });
  renderTodos();
}

async function fetchTodosFromApi() {
  refreshBtn.disabled = true;
  todoBoxEl.setAttribute('aria-busy', 'true');
  todoLoadingEl.hidden = false;
  todoListEl.textContent = '';

  try {
    const res = await fetch(`${API_URL}?limit=10&skip=${Math.floor(Math.random() * 120)}`);
    if (!res.ok) throw new Error(`Request failed with status ${res.status}`);

    const data = await res.json();
    if (!Array.isArray(data.todos)) throw new Error('The API returned an invalid response');

    todos = data.todos.map((item) => ({
      id: item.id,
      todo: item.todo,
      completed: item.completed,
    }));
    saveTodos();
    renderTodos();
  } catch (error) {
    console.error('Task request failed:', error);
    showToast('Could not load tasks');
  } finally {
    refreshBtn.disabled = false;
    todoBoxEl.setAttribute('aria-busy', 'false');
    todoLoadingEl.hidden = true;
  }
}

todoForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = todoInput.value.trim();
  if (!text) return;
  addTodo(text);
  todoInput.value = '';
  todoInput.focus();
});

clearCompletedBtn.addEventListener('click', clearCompleted);
refreshBtn.addEventListener('click', fetchTodosFromApi);
filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => setFilter(btn.dataset.filter));
});

const savedTodos = loadTodos();
if (savedTodos && savedTodos.length > 0) {
  todos = savedTodos;
  todoLoadingEl.hidden = true;
  renderTodos();
} else {
  fetchTodosFromApi();
}
