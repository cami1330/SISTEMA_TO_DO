// src/components/CrearTarea.jsx
import { useState } from "react";
import { crearTarea } from "../services/api";

export default function CrearTarea({ token, onClose }) {
  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [categoria, setCategoria] = useState("personal");
  const [fechaEntrega, setFechaEntrega] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    await crearTarea(token, {
      titulo,
      descripcion,
      categoria,
      fecha_entrega: fechaEntrega,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
      <form className="bg-white p-6 rounded-xl w-96 shadow-lg" onSubmit={handleSubmit}>
        <h2 className="text-xl font-bold mb-4">Crear Nueva Tarea</h2>

        <input
          className="border w-full p-2 rounded mb-3"
          placeholder="Título"
          onChange={(e) => setTitulo(e.target.value)}
        />

        <textarea
          className="border w-full p-2 rounded mb-3"
          placeholder="Descripción"
          rows="3"
          onChange={(e) => setDescripcion(e.target.value)}
        />

        <select
          className="border w-full p-2 rounded mb-3"
          onChange={(e) => setCategoria(e.target.value)}
        >
          <option value="personal">Personal</option>
          <option value="trabajo">Trabajo</option>
          <option value="estudio">Estudio</option>
        </select>

        <input
          type="date"
          className="border w-full p-2 rounded mb-4"
          onChange={(e) => setFechaEntrega(e.target.value)}
        />

        <div className="flex justify-end gap-2">
          <button
            type="button"
            className="px-3 py-2 bg-gray-400 rounded text-white"
            onClick={onClose}
          >
            Cancelar
          </button>

          <button className="px-3 py-2 bg-blue-600 rounded text-white">
            Guardar
          </button>
        </div>
      </form>
    </div>
  );
}
