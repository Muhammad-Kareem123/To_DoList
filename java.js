// Select elements
const taskInput = document.getElementById('inp');
const addButton = document.getElementById('btn_add');
const taskList = document.getElementById('task-list');
const emptyListMessage = document.getElementById('empty-list');

// Fade-in effect for container on page load
document.addEventListener('DOMContentLoaded', () => {
    const container = document.querySelector('.container');
    setTimeout(() => {
        container.style.opacity = '1';
        container.style.transform = 'translateY(0)';
    }, 200);
});

// Load saved tasks
loadTasks();

// Check if tasks exist to show/hide empty list message
checkEmptyList();

// Add new task when clicking the add button
addButton.addEventListener('click', addTask);

// Add ripple effect when clicking the button
addButton.addEventListener('mousedown', createRippleEffect);

// Add task when pressing Enter
taskInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTask();
    }
});

// Focus on input field when page loads
window.addEventListener('load', function() {
    taskInput.focus();
});

// Function to create ripple effect on click
function createRippleEffect(e) {
    const button = e.currentTarget;
    const circle = document.createElement('span');
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;
    
    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${e.clientX - button.offsetLeft - radius}px`;
    circle.style.top = `${e.clientY - button.offsetTop - radius}px`;
    circle.classList.add('ripple');
    
    const ripple = button.querySelector('.ripple');
    if (ripple) {
        ripple.remove();
    }
    
    button.appendChild(circle);
}

// Function to add a new task
function addTask() {
    const taskText = taskInput.value.trim();
    
    if (taskText === '') {
        // Shake effect for input field when no text is entered
        taskInput.classList.add('shake');
        setTimeout(() => {
            taskInput.classList.remove('shake');
        }, 500);
        return;
    }
    
    // Create new task
    createTaskElement(taskText);
    
    // Clear input field
    taskInput.value = '';
    taskInput.focus();
    
    // Save tasks
    saveTasks();
    
    // Check if tasks exist to show/hide empty list message
    checkEmptyList();
}

// Function to create a new task element
function createTaskElement(taskText, isCompleted = false) {
    // Create task elements
    const li = document.createElement('li');
    const span = document.createElement('span');
    span.textContent = taskText;
    
    if (isCompleted) {
        span.classList.add('completed');
    }
    
    // Create container for buttons
    const actions = document.createElement('div');
    actions.className = 'actions';
    
    // Create complete icon
    const completeIcon = document.createElement('i');
    completeIcon.className = 'fas fa-check';
    
    // Create delete icon
    const deleteIcon = document.createElement('i');
    deleteIcon.className = 'fas fa-trash';
    
    // Add elements to the list
    actions.appendChild(completeIcon);
    actions.appendChild(deleteIcon);
    li.appendChild(span);
    li.appendChild(actions);
    taskList.appendChild(li);
    
    // Add fade-in effect for new task
    li.style.opacity = '0';
    li.style.transform = 'translateX(-30px)';
    setTimeout(() => {
        li.style.opacity = '1';
        li.style.transform = 'translateX(0)';
    }, 10);
    
    // Add complete functionality
    completeIcon.addEventListener('click', function() {
        span.classList.toggle('completed');
        
        // Add pulse effect when completing a task
        if (span.classList.contains('completed')) {
            li.classList.add('task-complete-animation');
            setTimeout(() => {
                li.classList.remove('task-complete-animation');
            }, 1000);
        }
        
        saveTasks();
    });
    
    // Add delete functionality
    deleteIcon.addEventListener('click', function() {
        // Fade-out effect before deletion
        li.style.opacity = '0';
        li.style.transform = 'translateX(-30px)';
        
        setTimeout(() => {
            li.remove();
            saveTasks();
            checkEmptyList();
        }, 300);
    });
}

// Function to check if tasks exist to show/hide empty list message
function checkEmptyList() {
    if (taskList.children.length > 0) {
        emptyListMessage.style.display = 'none';
    } else {
        emptyListMessage.style.display = 'block';
    }
}

// Function to save tasks to local storage
function saveTasks() {
    const tasks = [];
    const taskItems = document.querySelectorAll('#task-list li span');
    
    taskItems.forEach(function(item) {
        const task = {
            text: item.textContent,
            completed: item.classList.contains('completed')
        };
        tasks.push(task);
    });
    
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Function to load tasks from local storage
function loadTasks() {
    const tasks = localStorage.getItem('tasks');
    
    if (tasks) {
        const parsedTasks = JSON.parse(tasks);
        
        parsedTasks.forEach(function(task) {
            createTaskElement(task.text, task.completed);
        });
    }
}

// Add CSS for effects
const style = document.createElement('style');
style.textContent = `
    .container {
        opacity: 0;
        transform: translateY(20px);
        transition: opacity 0.5s ease, transform 0.5s ease;
    }
    
    .ripple {
        position: absolute;
        background: rgba(255, 255, 255, 0.3);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);