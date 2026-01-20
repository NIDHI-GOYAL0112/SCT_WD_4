function addTask() {
  const taskText = document.getElementById("taskInput").value;
  const date = document.getElementById("dateInput").value;
  const time = document.getElementById("timeInput").value;

  if (taskText === "") {
    alert("Please enter a task");
    return;
  }

  const task = {
    text: taskText,
    date: date,
    time: time,
    completed: false
  };

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));

  displayTasks();
  document.getElementById("taskInput").value = "";
}

function displayTasks(filter = "all") {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  // 🔹 AUTO SORT BY DATE & TIME (Feature 3)
  tasks.sort((a, b) => {
    return new Date(`${a.date} ${a.time}`) - new Date(`${b.date} ${b.time}`);
  });

  let visibleTasks = 0;

  tasks.forEach((task, index) => {
    if (
      (filter === "completed" && !task.completed) ||
      (filter === "pending" && task.completed)
    ) return;

    visibleTasks++;

    const li = document.createElement("li");
    li.className = "task-item";

    const statusClass = task.completed ? "done" : "pending";
    const statusText = task.completed ? "Completed" : "Pending";

    li.innerHTML = `
      <div class="task-header">
        <span class="status ${statusClass}">${statusText}</span>
      </div>

      <span class="task-text ${task.completed ? "completed" : ""}">
        ${task.text}<br>
        <small>${task.date} ⏰ ${task.time}</small>
      </span>

      <div class="task-actions">
        <button onclick="completeTask(${index})">✔</button>
        <button onclick="editTask(${index})">✏</button>
        <button onclick="deleteTask(${index})">❌</button>
      </div>
    `;

    taskList.appendChild(li);
  });

  // 🔹 EMPTY STATE (Feature 2)
  if (visibleTasks === 0) {
    taskList.innerHTML = `<p class="empty">📝 No tasks found</p>`;
  }
}


function completeTask(index) {
  let tasks = JSON.parse(localStorage.getItem("tasks"));
  tasks[index].completed = !tasks[index].completed;
  localStorage.setItem("tasks", JSON.stringify(tasks));
  displayTasks();
}


function editTask(index) {
  let tasks = JSON.parse(localStorage.getItem("tasks"));
  let newText = prompt("Edit task", tasks[index].text);

  if (newText !== null && newText.trim() !== "") {
    tasks[index].text = newText;
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTasks();
  }
}


function deleteTask(index) {
  let tasks = JSON.parse(localStorage.getItem("tasks"));
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  displayTasks();
}

displayTasks();
