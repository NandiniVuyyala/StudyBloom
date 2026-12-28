console.log("StudyBloom JavaScript is connected! 🌸");
const taskInput = document.getElementById("taskInput");
const priorityInput = document.getElementById("priorityInput");
const dateInput = document.getElementById("dateInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const clearCompletedBtn =
    document.getElementById("clearCompletedBtn");

const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");

const searchInput = document.getElementById("searchInput");
const priorityFilter = document.getElementById("priorityFilter");

const completionMessage =
    document.getElementById("completionMessage");


// ==============================
// LOAD TASKS FROM LOCAL STORAGE
// ==============================

let tasks =
    JSON.parse(localStorage.getItem("studyBloomTasks")) || [];


// ==============================
// ADD TASK
// ==============================

addTaskBtn.addEventListener("click", function () {

    const taskName = taskInput.value.trim();
    const priority = priorityInput.value;
    const date = dateInput.value;

    // Check if task name is empty
    if (taskName === "") {

        alert("Please enter a task 🌷");

        return;
    }

    // Create task object
    const task = {

        name: taskName,
        priority: priority,
        date: date,
        completed: false

    };

    // Add task to array
    tasks.push(task);

    // Save tasks
    localStorage.setItem(
        "studyBloomTasks",
        JSON.stringify(tasks)
    );

    // Display tasks
    displayTasks();

    // Update progress
    updateProgress();

    // Clear inputs
    taskInput.value = "";
    dateInput.value = "";

});


// ==============================
// DISPLAY ALL TASKS
// ==============================

function displayTasks() {

    taskList.innerHTML = "";

    tasks.forEach(function (task, index) {

        const taskCard = document.createElement("div");

        taskCard.className = task.completed
            ? "task-card completed"
            : "task-card";

        taskCard.innerHTML = `

            <div>

                <h3>${task.name}</h3>

                <p>🌸 ${task.priority}</p>

                <p>
                    📅 ${task.date || "No date selected"}
                </p>

            </div>


            <div class="task-buttons">

                <button onclick="completeTask(${index})">

                    ${task.completed
                        ? "✅ Completed"
                        : "☐ Complete"}

                </button>


                <button onclick="deleteTask(${index})">

                    🗑️ Delete

                </button>

            </div>

        `;

        taskList.appendChild(taskCard);

    });

}


// ==============================
// COMPLETE / UNCOMPLETE TASK
// ==============================

function completeTask(index) {

    tasks[index].completed =
        !tasks[index].completed;

    // Save changes
    localStorage.setItem(
        "studyBloomTasks",
        JSON.stringify(tasks)
    );

    displayTasks();

    updateProgress();

}


// ==============================
// DELETE TASK
// ==============================

function deleteTask(index) {

    tasks.splice(index, 1);

    // Save changes
    localStorage.setItem(
        "studyBloomTasks",
        JSON.stringify(tasks)
    );

    displayTasks();

    updateProgress();

}


// ==============================
// UPDATE PROGRESS
// ==============================

function updateProgress() {

    const total = tasks.length;

    const completed = tasks.filter(function (task) {

        return task.completed;

    }).length;

    const pending = total - completed;


    // Update numbers

    totalTasks.textContent = total;

    completedTasks.textContent = completed;

    pendingTasks.textContent = pending;


    // Calculate percentage

    let percentage = 0;

    if (total > 0) {

        percentage =
            (completed / total) * 100;

    }


    // Update progress bar

    const progressFill =
        document.querySelector(".progress-fill");

    progressFill.style.width =
        percentage + "%";


    // ==========================
    // COMPLETION MESSAGE 🌸
    // ==========================

    if (total > 0 && completed === total) {

        completionMessage.textContent =
            "🌸 Your garden is blooming! You've completed everything! ✨";

    }

    else {

        completionMessage.textContent = "";

    }

}


// ==============================
// SEARCH TASKS 🔎
// ==============================

searchInput.addEventListener("input", function () {

    applyFilters();

});


// ==============================
// PRIORITY FILTER 🎀
// ==============================

priorityFilter.addEventListener("change", function () {

    applyFilters();

});


// ==============================
// SEARCH + PRIORITY FILTER
// ==============================

function applyFilters() {

    const searchText =
        searchInput.value.toLowerCase();

    const selectedPriority =
        priorityFilter.value;


    const filteredTasks =
        tasks.filter(function (task) {

            const matchesSearch =
                task.name
                    .toLowerCase()
                    .includes(searchText);


            const matchesPriority =
                selectedPriority === "all" ||
                task.priority === selectedPriority;


            return matchesSearch &&
                   matchesPriority;

        });


    displayFilteredTasks(filteredTasks);

}


// ==============================
// DISPLAY FILTERED TASKS
// ==============================

function displayFilteredTasks(filteredTasks) {

    taskList.innerHTML = "";


    filteredTasks.forEach(function (task) {

        // Find original position
        const originalIndex =
            tasks.indexOf(task);


        const taskCard =
            document.createElement("div");


        taskCard.className =
            task.completed
                ? "task-card completed"
                : "task-card";


        taskCard.innerHTML = `

            <div>

                <h3>${task.name}</h3>

                <p>🌸 ${task.priority}</p>

                <p>
                    📅 ${task.date || "No date selected"}
                </p>

            </div>


            <div class="task-buttons">

                <button onclick="completeTask(${originalIndex})">

                    ${task.completed
                        ? "✅ Completed"
                        : "☐ Complete"}

                </button>


                <button onclick="deleteTask(${originalIndex})">

                    🗑️ Delete

                </button>

            </div>

        `;


        taskList.appendChild(taskCard);

    });

}


// ==============================
// INITIAL DISPLAY
// ==============================

displayTasks();

updateProgress();
// ==============================
// CLEAR COMPLETED TASKS 🧹
// ==============================

clearCompletedBtn.addEventListener("click", function () {

    tasks = tasks.filter(function (task) {
        return !task.completed;
    });

    localStorage.setItem(
        "studyBloomTasks",
        JSON.stringify(tasks)
    );

    displayTasks();

    updateProgress();

});

if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./service-worker.js")
            .then(() => {
                console.log("StudyBloom is ready for offline use!");
            })
            .catch((error) => {
                console.log("Service Worker registration failed:", error);
            });
    });
}