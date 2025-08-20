const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTask');
const taskList = document.getElementById('taskList');

// Función para crear una tarea con botón eliminar
function createTask(taskObj, save = true) {
  const li = document.createElement('li');
  li.textContent = taskObj.text;

  if (taskObj.completed) {
    li.classList.add('completed');
  }

  li.addEventListener('click', () => {
    li.classList.toggle('completed');
    toggleTask(taskObj.text); // actualizar estado en localStorage
  });

  const editBtn = document.createElement('button');
  editBtn.textContent = '✏️';
  editBtn.classList.add('edit-btn');

  editBtn.addEventListener('click', (event) => {
    event.stopPropagation(); // evita que también marque como completada
    const newText = prompt('Edita la tarea:', taskObj.text);
    if (newText && newText.trim() !== '') {
    li.firstChild.textContent = newText; // cambia el texto visible
    updateTask(taskObj.text, newText); // actualiza en localStorage
    taskObj.text = newText; // actualiza en memoria
  }
  });

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = '🗑️';
  deleteBtn.classList.add('delete-btn');

  deleteBtn.addEventListener('click', (event) => {
    event.stopPropagation(); // evita que también marque como completada
    taskList.removeChild(li);
    deleteTask(taskObj.text);
  });

  li.appendChild(editBtn);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);

  if (save) {
    saveTask(taskObj);
  }
}

function saveTask(taskObj) {
  let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks.push(taskObj);
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function deleteTask(text) {
  let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks = tasks.filter(task => task.text !== text);
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function toggleTask(text) {
  let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks = tasks.map(task => {
    if (task.text === text) {
      return { ...task, completed: !task.completed };
    }
    return task;
  });
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function updateTask(oldText, newText) {
  let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks = tasks.map(task => {
    if (task.text === oldText) {
      return { ...task, text: newText };
    }
    return task;
  });
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Agregar tarea cuando se hace clic en el botón
addTaskBtn.addEventListener('click', () => {
  const taskText = taskInput.value.trim();

  if (taskText !== '') {
  createTask({ text: taskText, completed: false });
  taskInput.value = '';
}
});

window.addEventListener('DOMContentLoaded', () => {
  const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks.forEach(task => createTask(task, false)); // false = no volver a guardar
});s