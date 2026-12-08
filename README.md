[README.md](https://github.com/user-attachments/files/36026245/README.md)
# To-Do List App (with API Integration)
# Presentation [Task_Management_To-Do_List_Presentation.pdf](https://github.com/user-attachments/files/36026742/Task_Management_To-Do_List_Presentation.pdf)
#FIGMA https://www.figma.com/design/R421NZWwsCPxmzIismjZRJ/Untitled?node-id=0-1&t=GlbIbcfYUyW6LUXR-1

Небольшое веб-приложение для управления задачами (to-do list), сделанное на
чистом HTML, CSS и JavaScript (без фреймворков), по мотивам Figma-макета
"Task Management & To-do List App".

## 📋 Описание проекта

Приложение позволяет добавлять, выполнять, фильтровать и удалять задачи.
Задачи сохраняются в `localStorage`, поэтому не пропадают после обновления
страницы. Отдельная фишка — кнопка **"Задача из API"**, которая обращается к
открытому API [dummyjson.com](https://dummyjson.com/todos/random) и добавляет
случайную задачу в список.

## ⚙️ Функциональность

- Добавление новой задачи (с выбором приоритета: низкий / средний / высокий)
- Отметка задачи как выполненной
- Удаление задачи
- Фильтрация: Все / Активные / Выполненные
- Очистка всех выполненных задач одной кнопкой
- Счётчики задач (всего / в работе / готово) и круговой индикатор прогресса
- Получение случайной задачи через **Fetch API** (`async/await` + `try/catch`)
- Сохранение состояния в `localStorage` (данные не теряются при перезагрузке)

## 🧱 Технологии

- HTML5
- CSS3 (без препроцессоров и фреймворков)
- JavaScript (ES6+): `fetch`, `async/await`, `localStorage`,
  методы массивов `map / filter / find`, делегирование событий

## 📁 Структура проекта

```
todo-api-project/
├── index.html   — разметка страницы
├── style.css    — стили (цветовая схема по Figma-макету)
├── script.js    — логика приложения и запрос к API
└── README.md    — этот файл
```

## 🚀 Установка и запуск

1. Скачай или склонируй репозиторий:
   ```
   git clone <ссылка-на-репозиторий>
   ```
2. Перейди в папку проекта:
   ```
   cd todo-api-project
   ```
3. Просто открой файл `index.html` в браузере (двойной клик),
   либо запусти через Live Server в VS Code.

Backend не требуется — всё работает на стороне клиента.

## 🌐 Используемый API

- **GET** `https://dummyjson.com/todos/random`
- Публичный, бесплатный, не требует ключа.
- Возвращает объект вида:
  ```json
  {
    "id": 5,
    "todo": "Wash the car",
    "completed": false,
    "userId": 26
  }
  ```

## 🎨 Соответствие дизайну

Цветовая палитра (фиолетовый акцент `#6C5CE7`), карточки задач, круговой
прогресс и общая структура интерфейса сделаны по мотивам предоставленного
Figma-макета "Task Management & To-do List App".

## 👤 Автор

Проект выполнен в рамках домашнего задания (Week 10 — Final Project).

## 🔗 Ссылки

- GitHub репозиторий: *(вставь сюда свою ссылку)*
- Презентация проекта: *(вставь сюда ссылку на Google Drive)*
