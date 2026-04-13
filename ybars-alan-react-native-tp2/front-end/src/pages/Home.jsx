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
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-blue-300 to-indigo-600 text-gray-800">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">

        {/* HEADER */}
        <header className="mb-8 rounded-3xl border border-blue-200 bg-white/80 backdrop-blur-md p-8 shadow-2xl">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-800 bg-clip-text text-transparent">
            📋 Gestor de Tareas
          </h1>
          <p className="mt-3 max-w-2xl text-gray-600">
            Administra tus tareas de forma simple, rápida y moderna.
          </p>
        </header>

        {/* CONTENIDO */}
        <section className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">

          {/* FORM */}
          <div className="bg-white/80 backdrop-blur-md border border-blue-200 rounded-3xl p-6 shadow-xl">
            <TaskForm
              onSubmit={handleFormSubmit}
              initialData={editingTask}
              isLoading={loading}
              message={message}
            />

            {editingId && (
              <button
                onClick={cancelEdit}
                className="mt-4 w-full rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-md hover:scale-105 hover:shadow-lg transition-all duration-300"
              >
                ❌ Cancelar edición
              </button>
            )}
          </div>

          {/* LISTA */}
          <div className="bg-white/80 backdrop-blur-md border border-blue-200 rounded-3xl p-6 shadow-xl">
            <TaskList
              tasks={tasks}
              onEdit={handleEdit}
              onDelete={handleDelete}
              isLoading={loading}
            />
          </div>

        </section>
      </div>
    </div>
  );
}

export default Home;