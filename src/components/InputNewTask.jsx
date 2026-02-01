import { useState } from "react";
import Input from "./Input";

function InputNewTask({ onTaskAdd }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  return (
    <div className="bg-white rounded-md shadow-md p-6 flex flex-col gap-2 mt-8">
      <Input
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Digite o titulo da tarefa"
      />
      <Input
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        placeholder="Digite a descrição da tarefa"
      />
      <button
        onClick={() => {
          if (!title.trim() || !description.trim()) {
            return alert("Preencha o título e a descrição da tarefa.");
          }
          onTaskAdd(title, description);
          setTitle("");
          setDescription("");
        }}
        className="w-full p-3 text-lg bg-[#7B2CBF] hover:bg-[#5A189A] text-white rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-[#7B2CBF] transition-all mt-3"
      >
        Adicionar
      </button>
    </div>
  );
}

export default InputNewTask;
