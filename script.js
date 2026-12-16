
const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");

// Add a new task
addButton.addEventListener("click", function() {

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // Create a new list item
    const li = document.createElement("li");

    li.textContent = taskText;

    // Create delete button
    const deleteButton = document.createElement("button");

    deleteButton.textContent = "Delete";

    // Delete the task when clicked
    deleteButton.addEventListener("click", function() {
        li.remove();
    });

    // Add delete button to list item
    li.appendChild(deleteButton);

    // Add task to the list
    taskList.appendChild(li);

    // Clear input field
    taskInput.value = "";

});
