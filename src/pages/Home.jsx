import { useEffect, useMemo, useState } from "react";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

function Home() {
  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem("tasks");
      return savedTasks ? JSON.parse(savedTasks) : [];
    } catch (error) {
      console.error("Görevler okunamadı:", error);
      return [];
    }
  });

  const [editingTask, setEditingTask] = useState(null);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const completedTaskCount = useMemo(
    () => tasks.filter((task) => task.completed).length,
    [tasks]
  );

  const saveTask = (taskData) => {
    if (editingTask) {
      setTasks((currentTasks) =>
        currentTasks.map((task) =>
          task.id === editingTask.id ? { ...task, ...taskData } : task
        )
      );
      setEditingTask(null);
      return;
    }

    const newTask = {
      id: crypto.randomUUID(),
      ...taskData,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    setTasks((currentTasks) => [newTask, ...currentTasks]);
  };

  const deleteTask = (taskId) => {
    const confirmed = window.confirm(
      "Bu görevi silmek istediğinizden emin misiniz?"
    );

    if (!confirmed) return;

    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId)
    );

    if (editingTask?.id === taskId) {
      setEditingTask(null);
    }
  };

  const editTask = (task) => {
    setEditingTask(task);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleComplete = (taskId) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  return (
    <main className="container py-5">
      <header className="page-header text-center mb-4">
        <h1 className="display-6 fw-bold">Görev Takip Uygulaması</h1>
        <p className="lead mb-0">
          Görevlerini ekle, güncelle, tamamla ve düzenli şekilde takip et.
        </p>
      </header>

      <div className="row justify-content-center">
        <div className="col-xl-9 col-lg-10">
          <div className="row g-3 mb-4">
            <div className="col-md-6">
              <div className="stat-card">
                <span>Toplam görev</span>
                <strong>{tasks.length}</strong>
              </div>
            </div>

            <div className="col-md-6">
              <div className="stat-card">
                <span>Tamamlanan görev</span>
                <strong>{completedTaskCount}</strong>
              </div>
            </div>
          </div>

          <TaskForm
            onSave={saveTask}
            editingTask={editingTask}
            cancelEditing={() => setEditingTask(null)}
          />

          <TaskList
            tasks={tasks}
            onDelete={deleteTask}
            onEdit={editTask}
            onToggleComplete={toggleComplete}
          />
        </div>
      </div>
    </main>
  );
}

export default Home;
