import TaskItem from "./TaskItem";

function TaskList({ tasks, onDelete, onEdit, onToggleComplete }) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <h2 className="h5">Henüz görev yok</h2>
        <p className="text-secondary mb-0">
          Yukarıdaki formu kullanarak ilk görevini ekleyebilirsin.
        </p>
      </div>
    );
  }

  return (
    <section>
      <h2 className="h4 mb-3">Görevler</h2>

      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onDelete={onDelete}
          onEdit={onEdit}
          onToggleComplete={onToggleComplete}
        />
      ))}
    </section>
  );
}

export default TaskList;
