// Selecting HTML elements

const taskInput = document.getElementById("taskInput");

const addButton = document.getElementById("addButton");

const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");

const completedTasks = document.getElementById("completedTasks");

const pendingTasks = document.getElementById("pendingTasks");

const emptyMessage = document.getElementById("emptyMessage");


// Store our tasks

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


// Save tasks to localStorage

function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasks));

}


// Display tasks on the page

function displayTasks() {

    taskList.innerHTML = "";

    tasks.forEach(function(task) {

        const newItem = document.createElement("li");

        const taskText = document.createElement("span");

        taskText.textContent = task.name;

        taskText.classList.add("task-text");


        // Check if task is completed

        if (task.completed) {

            taskText.classList.add("completed");

        }


        // Create action buttons

        const actions = document.createElement("div");

        actions.classList.add("task-actions");


        // Complete button

        const completeButton = document.createElement("button");

        completeButton.textContent = "✓";

        completeButton.classList.add("complete-button");


        completeButton.addEventListener("click", function() {

            task.completed = !task.completed;

            saveTasks();

            displayTasks();

        });


        // Delete button

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.classList.add("delete-button");


        deleteButton.addEventListener("click", function() {

            tasks = tasks.filter(function(currentTask) {

                return currentTask.id !== task.id;

            });

            saveTasks();

            displayTasks();

        });


        // Add buttons to the page

        actions.appendChild(completeButton);

        actions.appendChild(deleteButton);


        // Add everything to the list item

        newItem.appendChild(taskText);

        newItem.appendChild(actions);

        taskList.appendChild(newItem);

    });


    // Update statistics

    updateStatistics();

}


// Add a new task

function addTask() {

    if (taskInput.value.trim() === "") {

        return;

    }


    const newTask = {

        id: Date.now(),

        name: taskInput.value.trim(),

        completed: false

    };


    tasks.push(newTask);

    saveTasks();

    displayTasks();


    taskInput.value = "";

}


// Update task statistics

function updateStatistics() {

    const total = tasks.length;

    const completed = tasks.filter(function(task) {

        return task.completed === true;

    }).length;


    const pending = total - completed;


    totalTasks.textContent = total;

    completedTasks.textContent = completed;

    pendingTasks.textContent = pending;


    // Show empty message when there are no tasks

    emptyMessage.style.display = total === 0 ? "block" : "none";

}


// Listen for button clicks

addButton.addEventListener("click", addTask);


// Allow users to press Enter

taskInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        addTask();

    }

});


// Display saved tasks when the page loads

displayTasks();