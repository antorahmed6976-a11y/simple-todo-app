console.log("Todo App Loaded!");

let todos = [];

const todoInput = document.querySelector("#todoInput");
const addTodoBtn = document.querySelector("#addTodoBtn");
const todoList = document.querySelector("#todoList");
const message = document.querySelector("#message");

function renderTodos(){
  // Clear the previous list
  todoList.innerHTML = "";

  // Create <li> for each item through the todos array
  todos.forEach((todoText, index)=>{
    const li = document.createElement("li");

    // text span
    const span = document.createElement("span");
    span.textContent = todoText;

    // delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");

    // delete event
    deleteBtn.addEventListener("click", () => {
      // ওই index থেকে item রিমুভ
      todos.splice(index, 1);
      renderTodos();
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);
    todoList.appendChild(li);
  });
}

// নতুন টাস্ক যোগ করার ফাংশন
function addTodo() {
  const text = todoInput.value.trim();

  if (text === "") {
    message.textContent = "Please enter a task.";
    message.style.color = "#e53935";
    return;
  }

  // array তে add
  todos.push(text);

  // ইনপুট ফাঁকা করা + মেসেজ ক্লিয়ার
  todoInput.value = "";
  message.textContent = "";

  // UI রিফ্রেশ
  renderTodos();
}

// "Add" বাটনের click event
addTodoBtn.addEventListener("click", () => {
  addTodo();
});

// Enter key press করলে add করা (user experience ভালো হয়)
todoInput.addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    addTodo();
  }
});