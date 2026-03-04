import './dom-mock.mjs';
import { TaskManager } from '../js/modules/tasks.js';

const listElement = document.createElement('ul');
const inputElement = document.createElement('input');
const addButtonElement = document.createElement('button');
const taskManager = new TaskManager(listElement, inputElement, addButtonElement);

// Create 1000 tasks
for (let i = 0; i < 1000; i++) {
    taskManager.tasks.push({ id: i, text: 'Task ' + i, completed: false });
}
taskManager.render();

const start = performance.now();
for (let i = 0; i < 10000; i++) {
    const task = taskManager.tasks[i % 1000];
    task.completed = !task.completed;
    taskManager.updateTaskElement(listElement.children[i % 1000], task);
}
const end = performance.now();
console.log(`Time: ${end - start}ms`);
