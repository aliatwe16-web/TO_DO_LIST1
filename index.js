const nameHTML = document.getElementById("name")
nameHTML.addEventListener("change", function () {
    localStorage.setItem("name", nameHTML.value)
});
window.addEventListener("DOMContentLoaded", function () {
    let savedName = localStorage.getItem("name") || ""
    nameHTML.value = savedName

});
let todos = JSON.parse(localStorage.getItem("todos")) || []

const formHTML = document.getElementById("new-todo-form")
formHTML.addEventListener("submit", function (event) {
    event.preventDefault()
    const todo = {
        content: document.getElementById("content").value,
        category: document.querySelector("input[name='category']:checked").value,
        completed: false,
        id: new Date().getTime()


    }
    todos.push(todo)
    console.log(todos)
    localStorage.setItem("todos", JSON.stringify(todos))
    event.target.reset()   // reset the page fter press on the button
    // console.log(JSON.stringify(todos))
    displayTodos()



});
function displayTodos() {
    const todolist = document.getElementById("todo-list");
    todolist.innerHTML = ""
    todos.forEach(todoElement => {
        const todoItemContainer = document.createElement("div")
        todolist.appendChild(todoItemContainer)
        todoItemContainer.classList.add("todo-item")
        // create checkbox
        const label = document.createElement("label");
        const input = document.createElement("input");
        const span = document.createElement("span");
        input.type = "checkbox"
        span.classList.add("bubble")
        if (todoElement.category == "personal") {
            span.classList.add("personal")
        }
        else {
            span.classList.add("business")
        }
        label.appendChild(input)
        label.appendChild(span)
        input.checked = todoElement.completed // we are checnking or ucn accrording to the statics of the completed value
        todoItemContainer.appendChild(label)
        // display content
        const todoContent = document.createElement("div")
        todoContent.innerHTML = `<input type="text" value="${todoElement.content}" readonly>`
        todoContent.classList.add("todo-content")
        todoItemContainer.appendChild(todoContent)
        // srike through if the todo is completed
        if (todoElement.completed) {
            todoItemContainer.classList.add('done')
        }

        // creating buttons
        const buttonsContainer = document.createElement("div")
        const deleteBtn = document.createElement("button")
        const editBtn = document.createElement("button")

        deleteBtn.innerText = "Delete";
        editBtn.innerText = "Edit";
        buttonsContainer.classList.add("actions");
        deleteBtn.classList.add("delete");
        editBtn.classList.add("edit");

        buttonsContainer.appendChild(editBtn);
        buttonsContainer.appendChild(deleteBtn);
        todoItemContainer.appendChild(buttonsContainer);

        input.addEventListener("change", function (event) {
            todoElement.completed = event.target.checked // true if chebox is cheked false if it is not check
            localStorage.setItem("todos", JSON.stringify(todos))
            displayTodos();
        });
        // activiating the edit buttooon 
        editBtn.addEventListener("click", function () {
            const contentInput = todoContent.querySelector("input")
            contentInput.removeAttribute("readonly")
            contentInput.focus()   // for cursuer inside the input
            contentInput.addEventListener("blur", function (event) {
                contentInput.setAttribute("readonly", true)
                todoElement.content = event.target.value

                localStorage.setItem("todos", JSON.stringify(todos))
                displayTodos();


            });


        });

        deleteBtn.addEventListener("click", function () {
            todos = todos.filter((item) => {
                return item.id != todoElement.id
            });
            localStorage.setItem("todos", JSON.stringify(todos))
            displayTodos();


        });




    });

}
displayTodos()
