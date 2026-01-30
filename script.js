let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = "all";
let editIndex = null;

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function getIcon(type) {
  return (
    {
      work: "💼",
      study: "📚",
      health: "💪",
      home: "🏠",
      fun: "🎮",
    }[type] || "📝"
  );
}

function addTask() {
  const text = document.getElementById("taskText").value.trim();
  const date = document.getElementById("taskDate").value;
  const time = document.getElementById("taskTime").value;
  const type = document.getElementById("taskType").value;

  if (!text) return;

  if (editIndex === null) {
    tasks.push({ text, date, time, type, done: false });
  } else {
    tasks[editIndex] = { ...tasks[editIndex], text, date, time, type };
    editIndex = null;
  }

  clearInputs();
  save();
  render();
}

function editTask(index) {
  const task = tasks[index];

  document.getElementById("taskText").value = task.text;
  document.getElementById("taskDate").value = task.date;
  document.getElementById("taskTime").value = task.time;
  document.getElementById("taskType").value = task.type;

  editIndex = index;
}

function toggleTask(index) {
  tasks[index].done = !tasks[index].done;
  save();
  render();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  save();
  render();
}

function setFilter(type) {
  filter = type;
  render();
}

function clearInputs() {
  document.getElementById("taskText").value = "";
  document.getElementById("taskDate").value = "";
  document.getElementById("taskTime").value = "";
}

function render() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  let filtered = tasks;
  if (filter === "pending") filtered = tasks.filter((t) => !t.done);
  if (filter === "done") filtered = tasks.filter((t) => t.done);

  filtered.forEach((task, index) => {
    const div = document.createElement("div");
    div.className = "task" + (task.done ? " done" : "");

    div.innerHTML = `
      <div class="left">
        <span class="icon">${getIcon(task.type)}</span>
        <input type="checkbox" ${task.done ? "checked" : ""} onclick="toggleTask(${index})">
        <div>
          <strong>${task.text}</strong><br>
          <span class="date">📅 ${task.date || "No date"} ⏰ ${task.time || "--:--"}</span>
        </div>
      </div>

      <div>
        <button onclick="editTask(${index})">✏️</button>
        <button onclick="deleteTask(${index})">❌</button>
      </div>
    `;

    list.appendChild(div);
  });
}

render();
