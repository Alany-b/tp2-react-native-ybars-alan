import { useTasks } from "../hooks/useTasks";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

function Home() {
  const { tasks, loading, message, editingId, createTask, updateTask, deleteTask, startEdit, cancelEdit } = useTasks();

  const getEditingTask = () => {
    return tasks.find((task) => task._id === editingId);
  };

  const handleFormSubmit = async (formData) => {
    if (editingId) {
      await updateTask(editingId, formData.title, formData.description);
      cancelEdit();
    } else {
      await createTask(formData.title, formData.description);
    }
  };

  const handleEdit = (task) => {
    startEdit(task._id);
  };

  const handleDelete = async (id) => {
    await deleteTask(id);
  };

  const editingTask = getEditingTask();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <header className="mb-8 rounded-3xl border border-slate-800 bg-slate-900/80 p-8 shadow-xl shadow-slate-950/30">
          <h1 className="text-4xl font-semibold text-emerald-300">Gestor de Tareas</h1>
          <p className="mt-3 max-w-2xl text-slate-400">
            Usa este panel para crear, editar y borrar tareas conectadas al servidor.
          </p>
        </header>

        <section className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <TaskForm
              onSubmit={handleFormSubmit}
              initialData={editingTask}
              isLoading={loading}
              message={message}
            />
            {editingId && (
              <button
                onClick={cancelEdit}
                className="mt-4 w-full rounded-3xl border border-slate-600 bg-slate-950 px-6 py-3 text-sm font-semibold text-slate-300 transition hover:border-slate-500 hover:text-white"
              >
                Cancelar edición
              </button>
            )}
          </div>

          <TaskList tasks={tasks} onEdit={handleEdit} onDelete={handleDelete} isLoading={loading} />
        </section>
      </div>
    </div>
  );
}

export default Home;
