export function addTask(tasks, title) {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
        throw new RangeError("A task title cannot be empty.");
    }
    const task = {
        id: crypto.randomUUID(),
        title: trimmedTitle,
        status: "todo",
    };
    return [...tasks, task];
}
export function advanceTask(tasks, taskId) {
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
export function deleteTask(tasks, taskId) {
    return tasks.filter((task) => task.id !== taskId);
}
export function filterByStatus(tasks, status) {
    return tasks.filter((task) => task.status === status);
}
