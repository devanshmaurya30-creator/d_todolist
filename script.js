let user = localStorage.getItem("user");

// redirect if not logged in
if (!user && !window.location.pathname.includes("login.html")) {
  window.location.href = "login.html";
}

// dashboard welcome
if (document.getElementById("welcome")) {
  document.getElementById("welcome").innerText = "Welcome " + user;
}

// navigation
function goAdd() {
  window.location.href = "add.html";
}

function goView() {
  window.location.href = "view.html";
}

function goDashboard() {
  window.location.href = "dashboard.html";
}

function logout() {
  localStorage.removeItem("user");
  window.location.href = "login.html";
}

// get tasks (user-specific)
let tasks = JSON.parse(localStorage.getItem(user + "_tasks")) || [];

// CREATE
function addTask() {
  let input = document.getElementById("taskInput");
  let text = input.value.trim();

  if (text === "") return;

  tasks.push({ text: text, done: false });
  localStorage.setItem(user + "_tasks", JSON.stringify(tasks));

  alert("Task Added!");
  input.value = "";
}

// READ + UPDATE + DELETE
function renderTasks() {
  let list = document.getElementById("taskList");
  let emptyMsg = document.getElementById("emptyMsg");

  if (!list) return;

  list.innerHTML = "";

  if (tasks.length === 0) {
    emptyMsg.style.display = "block";
  } else {
    emptyMsg.style.display = "none";
  }

  tasks.forEach((task, index) => {
    let li = document.createElement("li");

    let span = document.createElement("span");
    span.textContent = task.text;

    if (task.done) span.classList.add("completed");

    // UPDATE (complete toggle)
    span.onclick = () => {
      tasks[index].done = !tasks[index].done;
      save();
    };

    // EDIT
    let edit = document.createElement("button");
    edit.textContent = "Edit";
    edit.onclick = () => {
      let newText = prompt("Edit task:", task.text);
      if (newText) {
        tasks[index].text = newText;
        save();
      }
    };

    // DELETE
    let del = document.createElement("button");
    del.textContent = "X";
    del.onclick = () => {
      tasks.splice(index, 1);
      save();
    };

    li.appendChild(span);
    li.appendChild(edit);
    li.appendChild(del);

    list.appendChild(li);
  });
}

// SAVE helper
function save() {
  localStorage.setItem(user + "_tasks", JSON.stringify(tasks));
  renderTasks();
}

// load tasks on view page
renderTasks();