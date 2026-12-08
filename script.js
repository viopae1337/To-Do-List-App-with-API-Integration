// ======================================================
// TO-DO LIST APP
// Используем: массивы/объекты, localStorage, fetch + async/await
// ======================================================

// Ключ, под которым храним задачи в localStorage
const STORAGE_KEY = "myTasks";

// API, из которого будем брать случайную задачу
const API_URL = "https://dummyjson.com/todos/random";

// Достаём элементы со страницы
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const prioritySelect = document.getElementById("prioritySelect");
const taskList = document.getElementById("taskList");
const emptyMessage = document.getElementById("emptyMessage");

const totalCountEl = document.getElementById("totalCount");
const activeCountEl = document.getElementById("activeCount");
const doneCountEl = document.getElementById("doneCount");

const progressCircle = document.getElementById("progressCircle");
const progressText = document.getElementById("progressText");

const randomTaskBtn = document.getElementById("randomTaskBtn");
const apiStatus = document.getElementById("apiStatus");

const clearCompletedBtn = document.getElementById("clearCompletedBtn");
const filterButtons = document.querySelectorAll(".filter-btn");

// Текущий фильтр (all / active / completed)
let currentFilter = "all";

// Загружаем задачи из localStorage, если там что-то есть
// Если нет — начинаем с пустого массива
let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

// ------------------------------------------------------
// Дата сегодня
// ------------------------------------------------------
function showTodayDate() {
  const date = new Date();
  const options = { day: "numeric", month: "long", weekday: "long" };
  document.getElementById("todayDate").textContent =
    date.toLocaleDateString("ru-RU", options);
}

// ------------------------------------------------------
// Сохранение задач в localStorage
// ------------------------------------------------------
function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// ------------------------------------------------------
// Отрисовка списка задач на странице
// ------------------------------------------------------
function renderTasks() {
  // сначала фильтруем задачи в зависимости от выбранного фильтра
  let filteredTasks = tasks;

  if (currentFilter === "active") {
    filteredTasks = tasks.filter((task) => !task.done);
  } else if (currentFilter === "completed") {
    filteredTasks = tasks.filter((task) => task.done);
  }

  // очищаем список и рисуем заново
  taskList.innerHTML = "";

  if (filteredTasks.length === 0) {
    emptyMessage.style.display = "block";
  } else {
    emptyMessage.style.display = "none";
  }

  filteredTasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = "task-item" + (task.done ? " done" : "");

    li.innerHTML = `
      <div class="task-checkbox ${task.done ? "checked" : ""}" data-id="${task.id}">
        ${task.done ? "✓" : ""}
      </div>
      <span class="task-text">${task.text}</span>
      <span class="priority-tag priority-${task.priority}">${priorityLabel(task.priority)}</span>
      <button class="delete-btn" data-id="${task.id}">🗑</button>
    `;

    taskList.appendChild(li);
  });

  updateStats();
}

// Превращаем priority в человеческую подпись
function priorityLabel(priority) {
  if (priority === "low") return "низкий";
  if (priority === "high") return "высокий";
  return "средний";
}

// ------------------------------------------------------
// Обновление статистики и прогресс-круга
// ------------------------------------------------------
function updateStats() {
  const total = tasks.length;
  const done = tasks.filter((task) => task.done).length;
  const active = total - done;

  totalCountEl.textContent = total;
  activeCountEl.textContent = active;
  doneCountEl.textContent = done;

  // считаем процент выполненных задач
  let percent = 0;
  if (total > 0) {
    percent = Math.round((done / total) * 100);
  }

  progressText.textContent = percent + "%";
  progressCircle.style.background =
    "conic-gradient(#6C5CE7 " + percent + "%, #EDE9FE " + percent + "%)";
}

// ------------------------------------------------------
// Добавление новой задачи
// ------------------------------------------------------
function addTask(text, priority) {
  // не добавляем пустые задачи
  const cleanText = text.trim();
  if (cleanText === "") return;

  const newTask = {
    id: Date.now(), // простой способ получить уникальный id
    text: cleanText,
    priority: priority,
    done: false,
  };

  tasks.push(newTask);
  saveTasks();
  renderTasks();
}

taskForm.addEventListener("submit", function (e) {
  e.preventDefault(); // чтобы страница не перезагружалась
  addTask(taskInput.value, prioritySelect.value);
  taskInput.value = "";
  taskInput.focus();
});

// ------------------------------------------------------
// Клик по задаче (выполнить / удалить)
// Используем один обработчик на весь список (делегирование событий)
// ------------------------------------------------------
taskList.addEventListener("click", function (e) {
  const id = Number(e.target.dataset.id);

  // клик по галочке
  if (e.target.classList.contains("task-checkbox")) {
    const task = tasks.find((t) => t.id === id);
    if (task) {
      task.done = !task.done;
      saveTasks();
      renderTasks();
    }
  }

  // клик по корзине
  if (e.target.classList.contains("delete-btn")) {
    tasks = tasks.filter((t) => t.id !== id);
    saveTasks();
    renderTasks();
  }
});

// ------------------------------------------------------
// Очистить выполненные задачи
// ------------------------------------------------------
clearCompletedBtn.addEventListener("click", function () {
  tasks = tasks.filter((t) => !t.done);
  saveTasks();
  renderTasks();
});

// ------------------------------------------------------
// Фильтры (Все / Активные / Выполненные)
// ------------------------------------------------------
filterButtons.forEach((btn) => {
  btn.addEventListener("click", function () {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderTasks();
  });
});

// ------------------------------------------------------
// API: получить случайную задачу с dummyjson.com
// Используем fetch + async/await + try/catch,
// как мы проходили на уроке по Fetch API
// ------------------------------------------------------
async function getRandomTaskFromAPI() {
  apiStatus.textContent = "Загружаем задачу...";
  randomTaskBtn.disabled = true;

  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Сервер ответил с ошибкой: " + response.status);
    }

    const data = await response.json();

    // data выглядит примерно так: { id: 1, todo: "Do something", completed: false }
    addTask(data.todo, "medium");

    apiStatus.textContent = "✅ Задача добавлена из API!";
  } catch (error) {
    console.error("Ошибка при запросе к API:", error);
    apiStatus.textContent = "😕 Не удалось получить задачу. Проверь интернет.";
  } finally {
    randomTaskBtn.disabled = false;

    // убираем сообщение через пару секунд
    setTimeout(() => {
      apiStatus.textContent = "";
    }, 3000);
  }
}

randomTaskBtn.addEventListener("click", getRandomTaskFromAPI);

// ------------------------------------------------------
// Запуск приложения
// ------------------------------------------------------
showTodayDate();
renderTasks();
