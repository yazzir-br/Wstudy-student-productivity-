
// NAVIGATIONS 
const toggleButton = document.querySelector('.toggle-button');
const navbar = document.querySelector('.navbar');

toggleButton.addEventListener('click', (e) => {
    e.preventDefault();
    navbar.classList.toggle('active');
}); 


// TODO SECTION

const Form = document.querySelector("#Todo-Form");
const Input = document.querySelector("#Todo-input");
const List = document.querySelector(".tasks-list");

document.addEventListener("DOMContentLoaded", loadTasks);   

Form.addEventListener("submit", AddTask);

function AddTask(e){

    e.preventDefault();

    const taskText = Input.value.trim(); 

    if(taskText === "") return;

    const Task = {

        id: Date.now(),
        text: taskText,
        completed: false

    };

    addTaskToDom(Task);

    saveTaskToLocalStorage(Task);

    Input.value = "";

}

function addTaskToDom(Task){

    const taskItem = document.createElement("div");
    taskItem.className = "task-item";
    taskItem.dataset.id = Task.id;
    taskItem.innerHTML = `

        <label class="task-left">

            <input
                type="checkbox"
                class="complete-checkbox"
                ${Task.completed ? "checked" : ""}
            >

            <span class="custom-radio"></span>

            <span class="task-text ${Task.completed ? "completed" : ""}">
                ${Task.text}
            </span>
        </label>

        <i class="fa-solid fa-xmark delete"></i>

    `;

    List.appendChild(taskItem);
    attachEventListeners(taskItem, Task);
}

function attachEventListeners(taskItem, Task){
    const deleteBtn = taskItem.querySelector(".delete");

    const checkbox = taskItem.querySelector(".complete-checkbox");

    deleteBtn.addEventListener("click", function(){
        deleteTask(Task.id);
        taskItem.remove();
    });

    checkbox.addEventListener("change", function(){
        toggleTask(Task.id);
    });

}

function saveTaskToLocalStorage(Task){
    const tasks =
        JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(Task);

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

function getTasksFromLocalStorage(){

    return JSON.parse(
        localStorage.getItem("tasks")
    ) || [];
}

function loadTasks(){
    const tasks =
        getTasksFromLocalStorage();
    tasks.forEach(Task => {
        addTaskToDom(Task);
    });
}

function deleteTask(id){
    let tasks =
        getTasksFromLocalStorage();
    tasks = tasks.filter(task => {
        return task.id !== id;
    });
    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

function toggleTask(id){
    let tasks =
        getTasksFromLocalStorage();
    tasks = tasks.map(task => {
        if(task.id === id){
            task.completed =
                !task.completed;
        }
        return task;

    });

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
    location.reload();
}