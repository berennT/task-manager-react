import { useEffect, useState } from "react";

function TaskForm({ onSave, editingTask, cancelEditing }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Orta");

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description);
      setPriority(editingTask.priority);
    } else {
      clearForm();
    }
  }, [editingTask]);

  const clearForm = () => {
    setTitle("");
    setDescription("");
    setPriority("Orta");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!title.trim()) {
      alert("Lütfen görev başlığı girin.");
      return;
    }

    onSave({
      title: title.trim(),
      description: description.trim(),
      priority,
    });

    clearForm();
  };

  const handleCancel = () => {
    clearForm();
    cancelEditing();
  };

  return (
    <section className="card mb-4">
      <div className="card-body p-4">
        <h2 className="h4 mb-3">
          {editingTask ? "Görevi Güncelle" : "Yeni Görev Ekle"}
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="title" className="form-label">
              Görev başlığı
            </label>
            <input
              id="title"
              type="text"
              className="form-control"
              placeholder="Örneğin: Proje raporunu hazırla"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              maxLength={80}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="description" className="form-label">
              Açıklama
            </label>
            <textarea
              id="description"
              className="form-control"
              rows="3"
              placeholder="Görevle ilgili kısa bir açıklama girin"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              maxLength={250}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="priority" className="form-label">
              Öncelik
            </label>
            <select
              id="priority"
              className="form-select"
              value={priority}
              onChange={(event) => setPriority(event.target.value)}
            >
              <option value="Düşük">Düşük</option>
              <option value="Orta">Orta</option>
              <option value="Yüksek">Yüksek</option>
            </select>
          </div>

          <button type="submit" className="btn btn-primary me-2">
            {editingTask ? "Değişiklikleri Kaydet" : "Görev Ekle"}
          </button>

          {editingTask && (
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={handleCancel}
            >
              İptal
            </button>
          )}
        </form>
      </div>
    </section>
  );
}

export default TaskForm;
