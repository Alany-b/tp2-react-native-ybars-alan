import TaskItem from "./TaskItem";

function TaskList({ tasks, onEdit, onDelete, isLoading = false }) {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl shadow-slate-950/30">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-slate-100">Lista de tareas</h2>
        <span className="rounded-full bg-slate-800 px-3 py-1 text-sm text-slate-300">
          {tasks.length} {tasks.length === 1 ? "tarea" : "tareas"}
        </span>
      </div>

      <div className="mt-6 space-y-4">
        {isLoading ? (
          <p className="text-slate-400">Cargando tareas…</p>
        ) : tasks.length === 0 ? (
          <p className="text-slate-400">No hay tareas creadas todavía.</p>
        ) : (
          tasks.map((task) => (
            <TaskItem
              key={task._id}
              task={task}
              onEdit={onEdit}
              onDelete={onDelete}
              isLoading={isLoading}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default TaskList;
