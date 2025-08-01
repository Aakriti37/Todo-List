// Array to store all todos
let todos = [];
let todoId = 1;

// Get references to DOM elements
const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');
const stats = document.getElementById('stats');

// Function to add a new todo
function addTodo() {
    const todoText = todoInput.value.trim();

    // Check if input is not empty
    if (todoText === '') {
        alert('Please enter a task!');
        return;
    }

    // Create new todo object
    const newTodo = {
        id: todoId++,
        text: todoText,
        completed: false
    };

    // Add to todos array
    todos.push(newTodo);

    // Clear input
    todoInput.value = '';

    //Re-render the list
    renderTodos();
    updateStats();
}

// Function to render all todos
function renderTodos() {
    // Clear the current list
    todoList.innerHTML = '';

    // Loop through todos and create HTML for each
    todos.forEach(todo => {
        const todoDiv = document.createElement('div');
        todoDiv.className = `todo-item ${todo.completed ? 'completed' : ''}`;

        todoDiv.innerHTML = `
        <input type="checkbox" class="checkbox" ${todo.completed ? 'checked' : ''} onchange="toggleTodo(${todo.id})">
        <span class="todo-text">${todo.text}</span>
        <button class="delete-btn" onclick="deleteTodo(${todo.id})">Delete</button>
        `;

        todoList.appendChild(todoDiv);
    });
}

// Function to toggle todo Completion
function toggleTodo(id) {
    const todo = todos.find(t => t.id === id);
    if (todo) {
        todo.completed = !todo.completed;
        renderTodos();
        updateStats();
    }
}

// Function to delete a todo
function deleteTodo(id) {
    todos = todos.filter(t => t.id !== id);
    renderTodos();
    updateStats();
}

// Function to update statistics
function updateStats() {
    const total = todos.length;
    const completed = todos.filter(t => t.completed).length;
    const remaining = total - completed;

    stats.textContent = `Total: ${total} tasks | Completed: ${completed} | Remaining: ${remaining}`;
}

// Event Listeners
addBtn.addEventListener('click', addTodo);

// Allow pressing Enter to add todo
todoInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTodo();
    }
});

// Initial render
renderTodos();
updateStats();
