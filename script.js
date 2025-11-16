const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Load saved tasks on page load
window.onload = () => {
    tasks.forEach(task => addTaskToUI(task.text, task.completed));
};

// Add task button click
addBtn.addEventListener("click", () => {
    const text = taskInput.value.trim();
    if (text === "") return alert("Please enter a task!");

    addTask(text);
    taskInput.value = "";
});

// Add task function
function addTask(text) {
    tasks.push({ text, completed: false });
    saveToLocalStorage();
    addTaskToUI(text, false);
}

function addTaskToUI(text, completed) {
    const li = document.createElement("li");
    if (completed) li.classList.add("completed");

    li.innerHTML = `
        <span class="task-text">${text}</span>
        <span class="delete-btn">X</span>
    `;

    // Toggle completed on click
    li.querySelector(".task-text").addEventListener("click", () => {
        li.classList.toggle("completed");
        toggleTask(text);
    });

    // Delete task
    li.querySelector(".delete-btn").addEventListener("click", () => {
        li.remove();
        deleteTask(text);
    });

    taskList.appendChild(li);
}

// Save tasks to localStorage
function saveToLocalStorage() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function toggleTask(text) {
    tasks = tasks.map(task => 
        task.text === text ? { ...task, completed: !task.completed } : task
    );
    saveToLocalStorage();
}

function deleteTask(text) {
    tasks = tasks.filter(task => task.text !== text);
    saveToLocalStorage();
}
