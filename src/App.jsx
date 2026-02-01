import Tasks from "./components/Tasks";
import { useState, useEffect } from "react";
import InputNewTask from "./components/InputNewTask";
import { v4 } from "uuid";

function App() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    async function fetchTasks() {
      const response = await fetch("http://localhost:3000/tasks", {
        method: "GET",
      });
      const data = await response.json();
      setTasks(data);
    }
    fetchTasks();
  }, []);

  async function onTaskClick(taskId) {
    try {
      const newTasks = tasks.map((task) => {
        if (task.id === taskId) {
          return { ...task, isCompleted: !task.isCompleted };
        }
        return task;
      });
      setTasks(newTasks);

      const taskToUpdate = newTasks.find((task) => task.id === taskId);
      await fetch(`http://localhost:3000/tasks/${taskId}`, {
        method: "PATCH",
        body: JSON.stringify({ isCompleted: taskToUpdate.isCompleted }),
        headers: {
          "Content-Type": "application/json",
        },
      });
    } catch (error) {
      console.error("Erro ao atualizar tarefa:", error);
    }
  }
  async function onTaskDelete(taskId) {
    try {
      const newTasks = tasks.filter((task) => task.id !== taskId);
      setTasks(newTasks);

      await fetch(`http://localhost:3000/tasks/${taskId}`, {
        method: "DELETE",
      });
    } catch (error) {
      console.error("Erro ao deletar tarefa:", error);
    }
  }
  async function onTaskAdd(title, description) {
    try {
      const newTask = {
        id: v4(),
        title: title,
        description: description,
        isCompleted: false,
      };
      await fetch("http://localhost:3000/tasks", {
        method: "POST",
        body: JSON.stringify(newTask),
        headers: {
          "Content-Type": "application/json",
        },
      });

      setTasks([...tasks, newTask]);
    } catch (error) {
      console.error("Erro ao adicionar tarefa:", error);
    }
  }
  return (
    <div className="w-screen h-screen bg-[#fdf4ff] flex justify-center p-6">
      <div className="w-[500px] space-y-4">
        <h1 className="text-3xl text-[#3C096C] font-bold text-center">
          Gerenciador de Tarefas
        </h1>
        <InputNewTask onTaskAdd={onTaskAdd} />
        <Tasks
          tasks={tasks}
          onTaskClick={onTaskClick}
          onTaskDelete={onTaskDelete}
          onTaskAdd={onTaskAdd}
        />
      </div>
    </div>
  );
}

export default App;
