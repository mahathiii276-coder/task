import {
  addTask,
  advanceTask,
  deleteTask,
  filterByStatus,
  type Task,
  type TaskStatus,
} from "./model.js";

type TaskFilter = TaskStatus | "all";

const taskForm = document.getElementById("task-form") as HTMLFormElement;
const taskInput = document.getElementById("task-input") as HTMLInputElement;
const addButton = document.getElementById("add-task-button") as HTMLButtonElement;
const taskList = document.getElementById("list") as HTMLUListElement;
const emptyState = document.getElementById("empty-state") as HTMLDivElement;
const emptyTitle = emptyState.querySelector(".empty-title") as HTMLParagraphElement;
const emptyCopy = emptyState.querySelector(".empty-copy") as HTMLParagraphElement;
const filterButtons =
  document.querySelectorAll<HTMLButtonElement>("[data-filter]");

const statusLabels: Record<TaskStatus, string> = {
  todo: "To do",
  "in-progress": "In progress",
  done: "Done",
};

let tasks: Task[] = [];
let activeFilter: TaskFilter = "all";

function render(): void {
  const visibleTasks =
    activeFilter === "all" ? tasks : filterByStatus(tasks, activeFilter);
  taskList.replaceChildren();

  for (const task of visibleTasks) {
    const item = document.createElement("li");
    item.className = "task-card";
    item.dataset.status = task.status;

    const content = document.createElement("div");
    content.className = "task-main";

    const title = document.createElement("span");
    title.className = "task-title";
    title.textContent = task.title;

    const badge = document.createElement("span");
    badge.className = "status-badge";
    badge.textContent = statusLabels[task.status];
    content.append(title, badge);

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const advanceButton = document.createElement("button");
    advanceButton.className = "action-button";
    advanceButton.type = "button";
    advanceButton.disabled = task.status === "done";
    advanceButton.textContent =
      task.status === "todo"
        ? "Start"
        : task.status === "in-progress"
          ? "Complete"
          : "Completed";
    advanceButton.setAttribute(
      "aria-label",
      `${advanceButton.textContent} ${task.title}`,
    );
    advanceButton.addEventListener("click", () => {
      tasks = advanceTask(tasks, task.id);
      render();
    });

    const removeButton = document.createElement("button");
    removeButton.className = "action-button delete-button";
    removeButton.type = "button";
    removeButton.textContent = "×";
    removeButton.setAttribute("aria-label", `Delete ${task.title}`);
    removeButton.addEventListener("click", () => {
      tasks = deleteTask(tasks, task.id);
      render();
    });

    actions.append(advanceButton, removeButton);
    item.append(content, actions);
    taskList.append(item);
  }

  const hasVisibleTasks = visibleTasks.length > 0;
  taskList.hidden = !hasVisibleTasks;
  emptyState.hidden = hasVisibleTasks;

  if (tasks.length > 0 && !hasVisibleTasks) {
    emptyTitle.textContent = "Nothing in this view.";
    emptyCopy.textContent = "Choose another filter or add a new task.";
  } else {
    emptyTitle.textContent = "A fresh start.";
    emptyCopy.textContent = "Add a task above and give your day a direction.";
  }
}

taskInput.addEventListener("input", () => {
  addButton.disabled = taskInput.value.trim().length === 0;
});

taskForm.addEventListener("submit", (event: SubmitEvent) => {
  event.preventDefault();
  const title = taskInput.value.trim();
  if (!title) {
    return;
  }

  tasks = addTask(tasks, title);
  taskInput.value = "";
  addButton.disabled = true;
  activeFilter = "all";
  updateFilterButtons();
  render();
  taskInput.focus();
});

function updateFilterButtons(): void {
  for (const button of filterButtons) {
    const filter = button.dataset.filter;
    const isFilter =
      filter === "all" ||
      filter === "todo" ||
      filter === "in-progress" ||
      filter === "done";

    if (isFilter) {
      const isActive = filter === activeFilter;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    }
  }
}

for (const button of filterButtons) {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    if (
      filter === "all" ||
      filter === "todo" ||
      filter === "in-progress" ||
      filter === "done"
    ) {
      activeFilter = filter;
      updateFilterButtons();
      render();
    }
  });
}

render();
