// Select DOM Elements
const input = document.getElementById('todo-input')
const addBtn = document.getElementById('add-btn')
const list = document.getElementById('todo-list')

// Try to load saved todos from localstorage (if any)

const saved = localStorage.getItem('todos')
const todos = saved ? JSON.parse(saved) : [];

function saveToDos(){
    // save current todos to local storage 
    localStorage.setItem('todos', JSON.stringify(todos));
}

// Create a Dom node for a todo  object  and append it to the list
function createToDoNode(todo, index){
    const li = document.createElement('li');
    //check box to toggle completion
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = !!todo.completed;
    checkbox.addEventListener("change", ()=>{
        todo.completed = checkbox.checked;

        //TODO:Visual feedback: strike through when completed
        textSpan.style.textDecoration = todo.completed?  'line-through': "" ;
        saveToDos();
    })

    //Text of the todo
    const textSpan =  document.createElement("span");
    textSpan.textContent = todo.text;
    textSpan.style.margin = '0 8px';
    if(todo.completed){
        textSpan.style.textDecoration = 'line-through';
    }
        //Add double-cick event listner to edit todo
        textSpan.addEventListener("dblclick", ()=>{
            const newText = prompt("Edit todo", todo.text);
            if(newText !== null){
                todo.text = newText.trim()
                textSpan.textContent = todo.text;
                saveToDos();
            }
        })

        //Delete todo Button
        const delBtn = document.createElement('button');
        delBtn.textContent = "Deleted";
        delBtn.addEventListener('click', ()=>{
            todos.splice(index, 1);
            render();
            saveToDos();
        })
        li.appendChild(checkbox);
        li.appendChild(textSpan);
        li.appendChild(delBtn);
        return li
    

}

// Render the whole todo from todos array
function render(){
    list.innerHTML = '';
    // Recreate each item
    todos.forEach((todo, index) => {
        const node = createToDoNode(todo, index);
        list.appendChild(node)
    });
}

function addTodo(){
    const text = input.value.trim();
    if(!text){
        return
    }

    //Push a new todo
    todos.push({text, completed: false});
    input.value = '';
    render()
    saveToDos();
}

// Render all todos
function render(){
    list.innerHTML = '';

    if(todos.length === 0){
        const msg = document.createElement('p');
        msg.textContent = "No tasks yet!";
        msg.style.color = "red";
        msg.style.textAlign = "center";
        msg.style.color = "black";
        msg.style.marginTop = "15px";
        msg.style.fontSize = "2.1rem";
        msg.style.opacity = "0.9";

        // stylish blur background (matching your todo list style)
        msg.style.backdropFilter = "blur(10px)";
        msg.style.background = "white";
        msg.style.borderRadius = "12px";    

        // fade-in animation
        // msg.style.animation = "fadeIn 0.4s ease";

        list.appendChild(msg);
        return;
    }

    todos.forEach((todo, index) => {
        const node = createToDoNode(todo, index);
        list.appendChild(node);
    });
}

// Event listeners
addBtn.addEventListener('click', addTodo);
input.addEventListener('keydown', (e)=>{
    if(e.key == 'Enter'){
        addTodo();
    }
})
render();

