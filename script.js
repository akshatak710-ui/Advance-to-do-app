let todos = JSON.parse(localStorage.getItem("todos")) || [];
let filter = "all";

const input = document.getElementById("todoInput");
const list = document.getElementById("todoList");
const searchInput = document.getElementById("search");
const darkBtn = document.getElementById("darkBtn");

document.getElementById("addBtn").addEventListener("click", addTodo);
darkBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

function save() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function addTodo() {
  if (!input.value.trim()) return;

  todos.push({
    id: Date.now(),
    text: input.value,
    completed: false
  });

  input.value = "";
  save();
  renderTodos();
}

function deleteTodo(id) {
  todos = todos.filter(t => t.id !== id);
  save();
  renderTodos();
}

function toggleComplete(id) {
  todos = todos.map(t =>
    t.id === id ? { ...t, completed: !t.completed } : t
  );
  save();
  renderTodos();
}

function editTodo(id) {
  const newText = prompt("Edit task:");
  if (!newText) return;

  todos = todos.map(t =>
    t.id === id ? { ...t, text: newText } : t
  );

  save();
  renderTodos();
}

function setFilter(f) {
  filter = f;
  renderTodos();
}

function renderTodos() {
  const search = searchInput.value.toLowerCase();
  list.innerHTML = "";

  let filtered = todos
    .filter(t =>
      filter === "all"
        ? true
        : filter === "completed"
        ? t.completed
        : !t.completed
    )
    .filter(t => t.text.toLowerCase().includes(search));

  filtered.forEach(t => {
    list.innerHTML += `
      <div class="todo">
        <span class="${t.completed ? "completed" : ""}">
          ${t.text}
        </span>
        <br>
        <button onclick="toggleComplete(${t.id})">✔</button>
        <button onclick="editTodo(${t.id})">Edit</button>
        <button onclick="deleteTodo(${t.id})">Delete</button>
      </div>
    `;
  });
}

searchInput.addEventListener("input", renderTodos);

renderTodos();