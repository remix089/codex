const STORAGE_KEY = "todo-app-items";

const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const taskCount = document.getElementById("task-count");
const clearCompleted = document.getElementById("clear-completed");
const todoItemTemplate = document.getElementById("todo-item-template");

let todos = loadTodos();
render();

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  todos.unshift({
    id: crypto.randomUUID(),
    text,
    completed: false,
  });

  input.value = "";
  persistAndRender();
});

clearCompleted.addEventListener("click", () => {
  todos = todos.filter((todo) => !todo.completed);
  persistAndRender();
});

list.addEventListener("click", (event) => {
  const toggle = event.target.closest(".todo-toggle");
  const deleteButton = event.target.closest(".delete-btn");

  if (toggle) {
    const item = toggle.closest(".todo-item");
    const todo = todos.find((entry) => entry.id === item.dataset.id);
    if (!todo) return;

    todo.completed = toggle.checked;
    persistAndRender();
  }

  if (deleteButton) {
    const item = deleteButton.closest(".todo-item");
    todos = todos.filter((entry) => entry.id !== item.dataset.id);
    persistAndRender();
  }
});

function loadTodos() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) return [];

    return parsed.filter((todo) => typeof todo.id === "string" && typeof todo.text === "string");
  } catch {
    return [];
  }
}

function persistAndRender() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  render();
}

function render() {
  list.textContent = "";

  for (const todo of todos) {
    const node = todoItemTemplate.content.firstElementChild.cloneNode(true);
    node.dataset.id = todo.id;

    const checkbox = node.querySelector(".todo-toggle");
    const text = node.querySelector(".todo-text");

    checkbox.checked = todo.completed;
    text.textContent = todo.text;

    if (todo.completed) {
      node.classList.add("completed");
    }

    list.append(node);
  }

  const completedCount = todos.filter((todo) => todo.completed).length;
  taskCount.textContent = `${todos.length} task${todos.length === 1 ? "" : "s"} (${completedCount} completed)`;
}
