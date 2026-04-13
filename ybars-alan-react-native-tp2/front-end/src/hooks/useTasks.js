import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL ?? "/api";

export function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/tasks`);
      if (!response.ok) throw new Error("Error fetching tasks");
      const data = await response.json();
      setTasks(data);
    } catch (error) {
      console.error(error);
      setMessage("No se pudo cargar la lista de tareas.");
    } finally {
      setLoading(false);
    }
  };

  const createTask = async (title, description) => {
    if (!title.trim() || !description.trim()) {
      setMessage("Completa título y descripción antes de guardar.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/tasks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: title.trim(), description: description.trim() }),
      });

      if (!response.ok) throw new Error("Error creating task");

      await fetchTasks();
      setMessage("Tarea creada correctamente.");
      return true;
    } catch (error) {
      console.error(error);
      setMessage("No se pudo crear la tarea.");
      return false;
    } finally {
      setLoading(false);
    }
  };

  const updateTask = async (id, title, description) => {
    if (!title.trim() || !description.trim()) {
      setMessage("Completa título y descripción antes de guardar.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/tasks/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: title.trim(), description: description.trim() }),
      });

      if (!response.ok) throw new Error("Error updating task");

      await fetchTasks();
      setEditingId(null);
      setMessage("Tarea actualizada correctamente.");
      return true;
    } catch (error) {
      console.error(error);
      setMessage("No se pudo actualizar la tarea.");
      return false;
    } finally {
      setLoading(false);
    }
  };

  const deleteTask = async (id) => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/tasks/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Error deleting task");

      await fetchTasks();
      setMessage("Tarea eliminada correctamente.");
      return true;
    } catch (error) {
      console.error(error);
      setMessage("No se pudo eliminar la tarea.");
      return false;
    } finally {
      setLoading(false);
    }
  };

  const startEdit = (taskId) => {
    setEditingId(taskId);
    setMessage("");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setMessage("");
  };

  const clearMessage = () => {
    setMessage("");
  };

  return {
    tasks,
    loading,
    message,
    editingId,
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
    startEdit,
    cancelEdit,
    clearMessage,
  };
}
