const addTaskBtn = document.getElementById("addTask");
const taskTitleInput = document.getElementById("taskTitle");
const taskDateInput = document.getElementById("taskDate");
const taskList = document.getElementById("taskList");

const titleError = document.getElementById("titleError");
const dateError = document.getElementById("dateError");

// Load tasks from localStorage on page load
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
tasks.forEach(task => createTaskElement(task.title, task.date, task.completed));

addTaskBtn.addEventListener("click", () => {
  const title = taskTitleInput.value.trim();
  const date = taskDateInput.value;

  let valid = true;

  // Reset error messages
  titleError.textContent = "";
  dateError.textContent = "";

  // TITLE VALIDATION: letters only
  if (title === "" || !/[a-zA-Z]/.test(title)) {
    titleError.textContent = "Title must contain letters!";
    valid = false;
  }

  // DATE VALIDATION: today or future only
  const today = new Date();
  today.setHours(0,0,0,0); // ignore time
  const selectedDate = new Date(date);

  if (!date || selectedDate < today) {
    dateError.textContent = "Date must be today or later!";
    valid = false;
  }

  if (!valid) return;

  // Add task to tasks array
  const task = { title, date, completed: false };
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));

  createTaskElement(title, date, false);

  // Clear inputs
  taskTitleInput.value = "";
  taskDateInput.value = "";
});

// FUNCTION: create task element in list
function createTaskElement(title, date, completed) {
  const li = document.createElement("li");
  li.textContent = `${title} (Due: ${date})`;
  if (completed) li.style.textDecoration = "line-through";

  const completeBtn = document.createElement("button");
  completeBtn.textContent = "Done";
  completeBtn.className = "complete-btn";
  completeBtn.addEventListener("click", () => {
    li.style.textDecoration = "line-through";
    updateTask(title, date, true);
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.className = "delete-btn";
  deleteBtn.addEventListener("click", () => {
    li.remove();
    tasks = tasks.filter(t => !(t.title === title && t.date === date));
    localStorage.setItem("tasks", JSON.stringify(tasks));
  });

  li.appendChild(completeBtn);
  li.appendChild(deleteBtn);

  taskList.appendChild(li);
}

// FUNCTION: update task completion in localStorage
function updateTask(title, date, completed) {
  tasks = tasks.map(t => {
    if (t.title === title && t.date === date) t.completed = completed;
    return t;
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}