function TaskItem({ task, onEdit, onDelete, isLoading = false }) {
  const handleDelete = () => {
    const confirmed = window.confirm("¿Estás seguro de que deseas eliminar esta tarea?");
    if (confirmed) {
      onDelete(task._id);
    }
  };

  return (
    <article className="rounded-3xl border border-slate-800 bg-slate-950/90 p-5 shadow-inner shadow-slate-900/40">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-100">{task.title}</h3>
          <p className="mt-2 text-slate-400">{task.description}</p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => onEdit(task)}
            disabled={isLoading}
            className="rounded-2xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm font-semibold text-emerald-300 transition hover:border-emerald-400 hover:text-emerald-200 disabled:opacity-60"
          >
            Editar
          </button>
          <button
            type="button"
            onClick={handleDelete}
            disabled={isLoading}
            className="rounded-2xl border border-red-600 bg-red-600/10 px-3 py-2 text-sm font-semibold text-red-300 transition hover:bg-red-600/20 disabled:opacity-60"
          >
            Eliminar
          </button>
        </div>
      </div>
    </article>
  );
}

export default TaskItem;
