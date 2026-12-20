const todoFrom = document.querySelector('#todo-form');
const todoInput = document.querySelector('#todo-input');
const todoList = document.querySelector('#todo-list');

todoFrom.addEventListener('submit', (e) => {

    e.preventDefault();

    const taskText = todoInput.value.trim()

    console.log(taskText)

    if (taskText === "") {

        alert("Please add task");

        return;
    }

    const li = document.createElement('li');
    const span = document.createElement('span');
    span.textContent = taskText;

    const completedBtn = document.createElement('button');
    completedBtn.textContent = "Completed";

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = "Delete"
    deleteBtn.classList.add('delete');

    completedBtn.addEventListener('click', () => {
        span.classList.toggle('completed');

    })

    deleteBtn.addEventListener('click', () => {
        li.remove()
    })

    li.appendChild(span);
    li.appendChild(completedBtn);
    li.appendChild(deleteBtn);

    todoList.appendChild(li)

    todoInput.value = "";



})

