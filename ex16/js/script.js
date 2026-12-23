"use strict";

const taskForm = document.querySelector("#form-cong-viec");
const taskInput = document.querySelector("#cong-viec-moi");
const taskList = document.querySelector("#danh-sach");
const taskSummary = document.querySelector("#thong-ke");

let nextTaskId = 4;
const tasks = [
  { id: 1, title: "Đọc chương HTML5 cơ bản", done: true },
  { id: 2, title: "Làm bài tập CSS Grid", done: false },
  { id: 3, title: "Quay video OBS nộp bài", done: false }
];

function renderTasks() {
  const fragment = document.createDocumentFragment();

  for (const task of tasks) {
    const item = document.createElement("li");
    item.className = task.done ? "cong-viec done" : "cong-viec";
    item.dataset.taskId = String(task.id);

    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    checkbox.className = "o-kiem";
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.setAttribute("aria-label", `Đánh dấu hoàn thành: ${task.title}`);

    const title = document.createElement("span");
    title.className = "ten-viec";
    title.textContent = task.title;

    const deleteButton = document.createElement("button");
    deleteButton.className = "nut-xoa";
    deleteButton.type = "button";
    deleteButton.dataset.action = "delete";
    deleteButton.textContent = "Xoá";
    deleteButton.setAttribute("aria-label", `Xoá công việc: ${task.title}`);

    label.append(checkbox, title);
    item.append(label, deleteButton);
    fragment.append(item);
  }

  taskList.replaceChildren(fragment);

  const remaining = tasks.filter((task) => !task.done).length;
  taskSummary.textContent = `Còn ${remaining} việc chưa hoàn thành`;
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = taskInput.value.trim();
  if (!title) {
    taskInput.focus();
    return;
  }

  tasks.push({ id: nextTaskId, title, done: false });
  nextTaskId += 1;
  taskInput.value = "";
  renderTasks();
  taskInput.focus();
});

taskList.addEventListener("change", (event) => {
  if (!event.target.matches('input[type="checkbox"]')) {
    return;
  }

  const item = event.target.closest("[data-task-id]");
  const task = tasks.find((entry) => entry.id === Number(item.dataset.taskId));
  if (!task) {
    return;
  }

  task.done = event.target.checked;
  renderTasks();
});

taskList.addEventListener("click", (event) => {
  const deleteButton = event.target.closest('[data-action="delete"]');
  if (!deleteButton) {
    return;
  }

  const item = deleteButton.closest("[data-task-id]");
  const taskIndex = tasks.findIndex((task) => task.id === Number(item.dataset.taskId));
  if (taskIndex === -1) {
    return;
  }

  tasks.splice(taskIndex, 1);
  renderTasks();
});

renderTasks();
