export type TaskStatus = "todo" | "in-progress" | "done";

export interface Task {
  id: string;
  title: string;
  status: TaskStatus;
}

export function addTask(tasks: Task[], title: string): Task[] {
  const trimmedTitle = title.trim();
  if (!trimmedTitle) {
    throw new RangeError("A task title cannot be empty.");
  }

  const task: Task = {
    id: crypto.randomUUID(),
    title: trimmedTitle,
    status: "todo",
  };
  return [...tasks, task];
}

export function advanceTask(tasks: Task[], taskId: string): Task[] {
  return tasks.map((task) => {
    if (task.id !== taskId || task.status === "done") {
      return task;
    }

    return {
      ...task,
      status: task.status === "todo" ? "in-progress" : "done",
    };
  });
}

export function deleteTask(tasks: Task[], taskId: string): Task[] {
  return tasks.filter((task) => task.id !== taskId);
}

export function filterByStatus(tasks: Task[], status: TaskStatus): Task[] {
  return tasks.filter((task) => task.status === status);
}
