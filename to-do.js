document.addEventListener("DOMContentLoaded", () => {
    
   
    const taskInput = document.getElementById("taskInput");
    const addTaskBtn = document.getElementById("addTaskBtn");
    const todoList = document.getElementById("todo-list");

    
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    
    
    tasks.forEach((task) => renderTasks(task));

    
    addTaskBtn.addEventListener("click", () => {
        
        
        const taskText = taskInput.value.trim();
        
        
        if(taskText === "") return;
        
        // Data Structure Blueprint Creation
        const newTask = {
            id: Date.now(),     
            text: taskText,     
            completed: false,   
        };
        
        
        tasks.push(newTask);   
        saveTasks();           
        renderTasks(newTask);  
        
       
        taskInput.value = "";  
    });

    
    function renderTasks(task) {
        
        
        const li = document.createElement("li");
        
        
        li.dataset.id = task.id;

        
        li.style.backgroundColor = "#2a2a2a";
        li.style.padding = "12px 16px";
        li.style.borderRadius = "6px";
        li.style.display = "flex";
        li.style.justifyContent = "space-between";
        li.style.alignItems = "center";
        li.style.border = "1px solid #3a3a3a";
        li.style.color = "#ffffff";

        const textSpan = document.createElement("span");
        textSpan.textContent = task.text;
        textSpan.style.cursor = "pointer";
        textSpan.style.flex = "1"; 

        
        if (task.completed) {
            textSpan.style.textDecoration = "line-through";
            textSpan.style.color = "#757575";
        }

        
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "✕";
        deleteBtn.style.background = "none";
        deleteBtn.style.border = "none";
        deleteBtn.style.color = "#ef4444"; // Vivid alert red
        deleteBtn.style.cursor = "pointer";
        deleteBtn.style.fontSize = "1rem";
        deleteBtn.style.padding = "0 4px";
        
        
        deleteBtn.addEventListener("mouseenter", () => deleteBtn.style.color = "#f87171");
        deleteBtn.addEventListener("mouseleave", () => deleteBtn.style.color = "#ef4444");

        
        textSpan.addEventListener("click", () => {
            task.completed = !task.completed; // Reverses boolean flag (true becomes false, and vice-versa)
            
            // Re-apply inline design rules across the node surface on the fly
            if (task.completed) {
                textSpan.style.textDecoration = "line-through";
                textSpan.style.color = "#757575";
            } else {
                textSpan.style.textDecoration = "none";
                textSpan.style.color = "#ffffff";
            }
            saveTasks(); // Commit state mutation change safely to local storage
        });

        
        deleteBtn.addEventListener("click", () => {
           
            tasks = tasks.filter(t => t.id !== task.id);
            
            saveTasks(); // Synchronize modified status out to the browser database layers
            
            
            li.remove();
        });

        
        li.appendChild(textSpan);
        li.appendChild(deleteBtn);

        
        todoList.appendChild(li);
    }

    
    function saveTasks() { 
       
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }
});
