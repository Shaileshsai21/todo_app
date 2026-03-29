let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all"; // remember active filter

// Add Task
function addTask() {
  let input = document.getElementById("taskInput");
  let task = input.value.trim();

  if (task === "") return;

  tasks.push({ text: task, completed: false });

  localStorage.setItem("tasks", JSON.stringify(tasks));
  input.value = "";

  displayTasks(currentFilter);
}

// Display Tasks
function displayTasks(filter = "all") {
  currentFilter = filter; // save current filter

  let list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((task, index) => {

    if (
      (filter === "completed" && !task.completed) ||
      (filter === "pending" && task.completed)
    ) return;

    let li = document.createElement("li");

    li.innerHTML = `
      <span class="${task.completed ? 'completed' : ''}" onclick="toggleTask(${index})">
        ${task.text}
      </span>

      <div class="actions">
        <button class="edit-btn" onclick="editTask(${index})">✏️</button>
        <button class="delete-btn" onclick="deleteTask(${index})">🗑️</button>
      </div>
    `;

    list.appendChild(li);
  });

  highlightActiveFilter();
}

// Delete Task
function deleteTask(index) {
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  displayTasks(currentFilter);
}

// Toggle Complete
function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  localStorage.setItem("tasks", JSON.stringify(tasks));
  displayTasks(currentFilter);
}

// Edit Task
function editTask(index) {
  let newTask = prompt("Edit your task:", tasks[index].text);

  if (newTask !== null && newTask.trim() !== "") {
    tasks[index].text = newTask.trim();
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTasks(currentFilter);
  }
}

// Highlight Active Filter Button
function highlightActiveFilter() {
  let buttons = document.querySelectorAll(".filters button");

  buttons.forEach(btn => {
    btn.classList.remove("active");
  });

  if (currentFilter === "all") buttons[0].classList.add("active");
  if (currentFilter === "completed") buttons[1].classList.add("active");
  if (currentFilter === "pending") buttons[2].classList.add("active");
}

// Enter key support
document.getElementById("taskInput")
  .addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
      addTask();
    }
});

// Load tasks
displayTasks();