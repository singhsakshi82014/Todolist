document.addEventListener('DOMContentLoaded', () => {
    const todoInput = document.getElementById('todo-input');
    const addButton = document.getElementById('add-button');
    const todoList = document.getElementById('todo-list');

    // --- 1. ADD ToDo Feature ---
    function addTodoItem(taskText, isCompleted = false) {
        if (!taskText) return;

        const listItem = document.createElement('li');
        if (isCompleted) {
            listItem.classList.add('completed');
        }

        const taskSpan = document.createElement('span');
        taskSpan.className = 'task-text';
        taskSpan.textContent = taskText;

        const actionsDiv = document.createElement('div');
        actionsDiv.className = 'actions';

        const editButton = document.createElement('button');
        editButton.className = 'edit-btn';
        editButton.textContent = 'Edit';

        const deleteButton = document.createElement('button');
        deleteButton.className = 'delete-btn';
        deleteButton.textContent = 'Delete';

        // Append elements
        actionsDiv.appendChild(editButton);
        actionsDiv.appendChild(deleteButton);
        
        listItem.appendChild(taskSpan);
        listItem.appendChild(actionsDiv);
        
        todoList.appendChild(listItem);
    }

    // Event listener for the Add button
    addButton.addEventListener('click', () => {
        const text = todoInput.value.trim();
        if (text) {
            addTodoItem(text);
            todoInput.value = ''; // Clear input
            todoInput.focus();
        }
    });

    // Allow adding by pressing Enter key
    todoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addButton.click();
        }
    });

    // --- Event Delegation for Edit, Delete, and Complete (Create) ---
    todoList.addEventListener('click', (e) => {
        const target = e.target;
        const listItem = target.closest('li');

        if (!listItem) return; // Click was not on a list item or its children

        // --- 2. DELETE ToDo Feature ---
        if (target.classList.contains('delete-btn')) {
            // Smooth working: Use a CSS transition for fading out before removal
            listItem.style.opacity = '0'; 
            setTimeout(() => {
                listItem.remove();
            }, 300); // Wait for the opacity transition to complete
        }

        // --- 3. EDIT ToDo Feature ---
        else if (target.classList.contains('edit-btn')) {
            const taskSpan = listItem.querySelector('.task-text');
            
            // Toggle between Edit and Save mode
            if (target.textContent === 'Edit') {
                target.textContent = 'Save';
                target.classList.remove('edit-btn');
                target.classList.add('save-btn');
                
                // Replace the span with an input field
                const editInput = document.createElement('input');
                editInput.type = 'text';
                editInput.className = 'edit-input';
                editInput.value = taskSpan.textContent;
                
                listItem.replaceChild(editInput, taskSpan);
                editInput.focus();
            } else { // It's the 'Save' button
                const editInput = listItem.querySelector('.edit-input');
                const newText = editInput.value.trim();
                
                if (newText) {
                    taskSpan.textContent = newText;
                    
                    target.textContent = 'Edit';
                    target.classList.remove('save-btn');
                    target.classList.add('edit-btn');
                    
                    // Replace the input field with the span
                    listItem.replaceChild(taskSpan, editInput);
                } else {
                    alert("Task cannot be empty!");
                    editInput.focus();
                }
            }
        }

        // --- 4. MARK AS COMPLETE (Create/Update Status) Feature ---
        else if (target.classList.contains('task-text')) {
            listItem.classList.toggle('completed');
        }
    });

    // Optional: Load some initial tasks
    addTodoItem("Buy groceries", false);
    addTodoItem("Finish HTML/CSS/JS ToDo App", true);
    addTodoItem("Read a book");
});