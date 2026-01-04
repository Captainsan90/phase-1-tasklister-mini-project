document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#create-task-form");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    //Select the input specifically by ID to satisfy the test environment
    const inputField = document.querySelector("#new-task-description");
    const taskDescription = inputField.value;

    buildToDo(taskDescription);
    
    // Clear input after submit
    form.reset();
  });

  function buildToDo(task) {
    const taskList = document.querySelector("#tasks");
    const li = document.createElement("li");
    li.textContent = task;
    taskList.appendChild(li);
  }
});