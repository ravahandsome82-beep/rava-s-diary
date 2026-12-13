// Elemen Navigasi Halaman Pembuka
const welcomeScreen = document.getElementById("welcome-screen");
const appScreen = document.getElementById("app-screen");
const startBtn = document.getElementById("start-btn");
const backBtn = document.getElementById("back-btn");

// Elemen Aplikasi To-Do List
const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const filterBtns = document.querySelectorAll(".filter-btn");
const taskCount = document.getElementById("task-count");
const clearCompletedBtn = document.getElementById("clear-completed");

let todos = JSON.parse(localStorage.getItem("todos")) || [];
let currentFilter = "all";

// Navigasi dari Halaman Pembuka ke Daftar Tugas
startBtn.addEventListener("click", () => {
  welcomeScreen.classList.add("hidden");
  appScreen.classList.remove("hidden");
  input.focus();
});

// Navigasi Kembali ke Halaman Pembuka
backBtn.addEventListener("click", () => {
  appScreen.classList.add("hidden");
  welcomeScreen.classList.remove("hidden");
});

function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function renderTodos() {
  list.innerHTML = "";

  const filteredTodos = todos.filter((todo) => {
    if (currentFilter === "active") return !todo.completed;
    if (currentFilter === "completed") return todo.completed;
    return true;
  });

  filteredTodos.forEach((todo) => {
    const li = document.createElement("li");
    li.className = `todo-item ${todo.completed ? "completed" : ""}`;

    const leftDiv = document.createElement("div");
    leftDiv.className = "todo-left";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;
    checkbox.addEventListener("change", () => toggleTodo(todo.id));

    const span = document.createElement("span");
    span.textContent = todo.text;

    leftDiv.append(checkbox, span);

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Hapus";
    deleteBtn.addEventListener("click", () => deleteTodo(todo.id));

    li.append(leftDiv, deleteBtn);
    list.appendChild(li);
  });

  const activeCount = todos.filter((t) => !t.completed).length;
  taskCount.textContent = `${activeCount} tugas tersisa`;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  todos.push({
    id: Date.now(),
    text,
    completed: false,
  });

  input.value = "";
  saveTodos();
  renderTodos();
});

function toggleTodo(id) {
  todos = todos.map((todo) =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo
  );
  saveTodos();
  renderTodos();
}

function deleteTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);
  saveTodos();
  renderTodos();
}

clearCompletedBtn.addEventListener("click", () => {
  todos = todos.filter((todo) => !todo.completed);
  saveTodos();
  renderTodos();
});

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderTodos();
  });
});

renderTodos();
