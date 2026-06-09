import { useEffect, useReducer } from "react";
import TasksContext from "./TasksContext";

const API_URL = import.meta.env.VITE_API_URL ?? "/api";

const initialState = {
  tasks: [],
  loading: false,
  message: "",
  editingId: null,
};

const tasksReducer = (state, action) => {
  switch (action.type) {
    case "FETCH_START":
      return { ...state, loading: true, message: "" };
    case "FETCH_SUCCESS":
      return { ...state, loading: false, tasks: action.payload };
    case "FETCH_ERROR":
      return { ...state, loading: false, message: action.payload };
    case "SET_MESSAGE":
      return { ...state, message: action.payload };
    case "SET_LOADING":
      return { ...state, loading: action.payload };
    case "START_EDIT":
      return { ...state, editingId: action.payload, message: "" };
    case "CANCEL_EDIT":
      return { ...state, editingId: null, message: "" };
    default:
      return state;
  }
};

export function TasksProvider({ children }) {
  const [state, dispatch] = useReducer(tasksReducer, initialState);

  const fetchTasks = async () => {
    dispatch({ type: "FETCH_START" });

    try {
      const response = await fetch(`${API_URL}/tasks`);
      if (!response.ok) throw new Error("Error fetching tasks");
      const data = await response.json();
      dispatch({ type: "FETCH_SUCCESS", payload: data });
    } catch (error) {
      console.error(error);
      dispatch({ type: "FETCH_ERROR", payload: "No se pudo cargar la lista de tareas." });
    }
  };

  const createTask = async (title, description) => {
    if (!title.trim() || !description.trim()) {
      dispatch({ type: "SET_MESSAGE", payload: "Completa título y descripción antes de guardar." });
      return false;
    }

    dispatch({ type: "SET_LOADING", payload: true });

    try {
      const response = await fetch(`${API_URL}/tasks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: title.trim(), description: description.trim() }),
      });

      if (!response.ok) throw new Error("Error creating task");

      await fetchTasks();
      dispatch({ type: "SET_MESSAGE", payload: "Tarea creada correctamente." });
      return true;
    } catch (error) {
      console.error(error);
      dispatch({ type: "SET_MESSAGE", payload: "No se pudo crear la tarea." });
      return false;
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  };

  const updateTask = async (id, title, description) => {
    if (!title.trim() || !description.trim()) {
      dispatch({ type: "SET_MESSAGE", payload: "Completa título y descripción antes de guardar." });
      return false;
    }

    dispatch({ type: "SET_LOADING", payload: true });

    try {
      const response = await fetch(`${API_URL}/tasks/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: title.trim(), description: description.trim() }),
      });

      if (!response.ok) throw new Error("Error updating task");

      await fetchTasks();
      dispatch({ type: "CANCEL_EDIT" });
      dispatch({ type: "SET_MESSAGE", payload: "Tarea actualizada correctamente." });
      return true;
    } catch (error) {
      console.error(error);
      dispatch({ type: "SET_MESSAGE", payload: "No se pudo actualizar la tarea." });
      return false;
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  };

  const deleteTask = async (id) => {
    dispatch({ type: "SET_LOADING", payload: true });

    try {
      const response = await fetch(`${API_URL}/tasks/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Error deleting task");

      await fetchTasks();
      dispatch({ type: "SET_MESSAGE", payload: "Tarea eliminada correctamente." });
      return true;
    } catch (error) {
      console.error(error);
      dispatch({ type: "SET_MESSAGE", payload: "No se pudo eliminar la tarea." });
      return false;
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  };

  const startEdit = (taskId) => {
    dispatch({ type: "START_EDIT", payload: taskId });
  };

  const cancelEdit = () => {
    dispatch({ type: "CANCEL_EDIT" });
  };

  const clearMessage = () => {
    dispatch({ type: "SET_MESSAGE", payload: "" });
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <TasksContext.Provider
      value={{
        ...state,
        fetchTasks,
        createTask,
        updateTask,
        deleteTask,
        startEdit,
        cancelEdit,
        clearMessage,
      }}
    >
      {children}
    </TasksContext.Provider>
  );
}