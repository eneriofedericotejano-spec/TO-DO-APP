const taskInput = document.getElementById("task-input");
const taskContainer = document.getElementById("task-list");
const btn = document.getElementById("add-btn");
const search = document.getElementById("search-input");
const remaining = document.getElementById("task-remaining");
let tasks = [];

// Add ng task
function addTask() {
  const value = taskInput.value.trim();

  if (value === "") {
    return;
  }

  tasks.push({ id: Date.now(), text: value, done: false });
  renderTasks();
  taskInput.value = "";
}

// Remaining

function updateCounter() {
   const remainingTask = tasks.filter((task) => !task.done);
    remaining.textContent = "Task Remaining: " + remainingTask.length;
}

// Render ng tasks
function renderTasks(list = tasks) {
  taskContainer.innerHTML = "";

  if (list.length === 0) {
    taskContainer.innerHTML = "<p>No tasks yet. Add one above!</p>";
    return;
  }

  list.forEach((task) => {
    // Mga ni create na mga element
    const taskItem = document.createElement("div");

    const doneCheck = document.createElement("input");
    doneCheck.type = "checkbox";

    const taskText = document.createElement("span");
    taskText.textContent = task.text;

    const deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = '<i class="fa-solid fa-trash"></i>';

    // Done
    doneCheck.addEventListener("change", function () {
      task.done = !task.done;
      taskText.classList.toggle("completed");
      updateCounter();
    });

    // Delete
    deleteBtn.addEventListener("click", function () {
      tasks = tasks.filter((t) => t.id !== task.id);
      renderTasks();
    });

    // classlist
    deleteBtn.classList.add("delete-btn");
    taskItem.classList.add("task-item");
    taskText.classList.add("task-text");
    doneCheck.classList.add("done-check");

    taskItem.appendChild(doneCheck);
    taskItem.appendChild(taskText);
    taskItem.appendChild(deleteBtn);
    taskContainer.appendChild(taskItem);
  });

  updateCounter();
}

// Add button
btn.addEventListener("click", addTask);

taskInput.addEventListener('keypress', function(e) {
    if(e.key === 'Enter') {
        addTask();
        taskInput.value = "";
    }
});

// Search
search.addEventListener('input', function() {
    const searchValue = search.value.toLowerCase();

    const filtered = tasks.filter(task => {
        return task.text.toLowerCase().includes(searchValue);
    });
    
    renderTasks(filtered);

});


renderTasks();
