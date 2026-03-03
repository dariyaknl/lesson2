const taskParent = document.querySelector('#task-parent');
const taskInput = document.querySelector('#task-input');
const addTaskBtn = document.querySelector('#add-task-btn');
const taskCounter = document.querySelector('#task-counter');
const livePreview = document.querySelector('#live-preview');
const searchInput = document.querySelector('#search-input');

function saveTasks() {
  const tasks = [...document.querySelectorAll('.task-item')].map(task => ({
    text: task.querySelector('.task-text').textContent,
    completed: task.classList.contains('completed')
  }));
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks() {
  const tasks = JSON.parse(localStorage.getItem('tasks'));
  if (!tasks) return;

  taskParent.innerHTML = '';

  tasks.forEach(task => {
    const li = document.createElement('li');
    li.className = 'task-item';
    if (task.completed) li.classList.add('completed');

    li.innerHTML = `
      <span class="task-text">${task.text}</span>
      <button class="delete-btn">Удалить</button>
    `;

    taskParent.appendChild(li);
  });

  updateCounter();
}

function updateCounter() {
  taskCounter.textContent = document.querySelectorAll('.task-item').length;
}

loadTasks();
updateCounter();

taskInput.addEventListener('input', () => {
  livePreview.textContent = taskInput.value;
});

addTaskBtn.addEventListener('click', () => {
  if (!taskInput.value.trim()) return;

  const li = document.createElement('li');
  li.className = 'task-item';
  li.innerHTML = `
    <span class="task-text">${taskInput.value}</span>
    <button class="delete-btn">Удалить</button>
  `;

  taskParent.appendChild(li);
  taskInput.value = '';
  livePreview.textContent = '';

  updateCounter();
  saveTasks();
});

taskParent.addEventListener('click', e => {
  if (e.target.classList.contains('delete-btn')) {
    e.target.parentElement.remove();
    updateCounter();
    saveTasks();
  } 
  else if (e.target.classList.contains('task-text')) {
    e.target.parentElement.classList.toggle('completed');
    saveTasks();
  }
});

taskParent.addEventListener('dblclick', e => {
  if (!e.target.classList.contains('task-text')) return;

  const span = e.target;
  const input = document.createElement('input');
  input.value = span.textContent;

  span.replaceWith(input);
  input.focus();

  input.addEventListener('blur', () => {
    span.textContent = input.value || span.textContent;
    input.replaceWith(span);
    saveTasks();
  });
});

searchInput.addEventListener('input', () => {
  const value = searchInput.value.toLowerCase();

  document.querySelectorAll('.task-item').forEach(task => {
    task.style.display = task.textContent.toLowerCase().includes(value)
      ? ''
      : 'none';
  });
});

document.querySelector('#grid-container').addEventListener('click', e => {
  const box = e.target.closest('.box');
  if (!box) return;

  document.querySelectorAll('.box').forEach(b => b.classList.remove('active'));
  box.classList.add('active');
});
