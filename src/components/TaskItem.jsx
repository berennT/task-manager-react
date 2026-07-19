function TaskItem({ task, onDelete, onEdit, onToggleComplete }) {
  const priorityClass = {
    Yüksek: "text-bg-danger",
    Orta: "text-bg-warning",
    Düşük: "text-bg-success",
  }[task.priority];

  return (
    <article
      className={`card task-card mb-3 ${
        task.completed ? "completed-task" : ""
      }`}
    >
      <div className="card-body">
        <div className="d-flex flex-wrap justify-content-between align-items-start gap-3">
          <div className="flex-grow-1">
            <h3 className="h5 mb-2">
              {task.completed ? <del>{task.title}</del> : task.title}
            </h3>

            <p className="text-secondary mb-2">
              {task.description || "Açıklama girilmedi."}
            </p>

            <div className="d-flex flex-wrap gap-2 align-items-center">
              <span className={`badge ${priorityClass}`}>
                {task.priority} öncelik
              </span>
              <small className="text-secondary">
                {new Date(task.createdAt).toLocaleDateString("tr-TR")}
              </small>
            </div>
          </div>

          <div className="task-actions d-flex flex-wrap gap-2 justify-content-end">
            <button
              type="button"
              className="btn btn-sm btn-success"
              onClick={() => onToggleComplete(task.id)}
            >
              {task.completed ? "Geri Al" : "Tamamla"}
            </button>

            <button
              type="button"
              className="btn btn-sm btn-warning"
              onClick={() => onEdit(task)}
            >
              Güncelle
            </button>

            <button
              type="button"
              className="btn btn-sm btn-danger"
              onClick={() => onDelete(task.id)}
            >
              Sil
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default TaskItem;
