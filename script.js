const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

// Load saved tasks
window.addEventListener('DOMContentLoaded', loadTasks);

addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addTask();
});

function addTask() {
  const text = taskInput.value.trim();
  if (text === '') return;

  const li = createTaskElement(text);
  taskList.appendChild(li);

  saveTasks();
  taskInput.value = '';
}

function createTaskElement(text) {
  const li = document.createElement('li');
  li.textContent = text;

  // Toggle done on click
  li.addEventListener('click', () => {
    li.classList.toggle('done');
    saveTasks();
  });

  // Delete button
  const delBtn = document.createElement('button');
  delBtn.textContent = 'Delete';
  delBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // prevent toggling done
    li.remove();
    saveTasks();
  });

  li.appendChild(delBtn);
  return li;
}

function saveTasks() {
  const tasks = [];
  document.querySelectorAll('#taskList li').forEach(li => {
    tasks.push({ text: li.firstChild.textContent, done: li.classList.contains('done') });
  });
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks() {
  const saved = JSON.parse(localStorage.getItem('tasks')) || [];
  saved.forEach(task => {
    const li = createTaskElement(task.text);
    if (task.done) li.classList.add('done');
    taskList.appendChild(li);
  });
}
