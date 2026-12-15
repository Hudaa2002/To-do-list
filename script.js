
const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");

// Add a new task
addButton.addEventListener("click", function() {

    const taskText = taskInput.value;

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // Create a new list item
    const li = document.createElement("li");

    li.textContent = taskText;

    // Add task to the list
    taskList.appendChild(li);

    // Clear input field
    taskInput.value = "";

});
