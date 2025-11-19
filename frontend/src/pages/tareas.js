// src/components/Tareas.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  listarTareas,
  actualizarTarea,
  eliminarTarea,
  completarTarea,   // <-- AGREGA ESTO
  asignarTarea      // <-- Y ESTO
} from "../services/api";


import CrearTarea from "../pages/crearTarea";

export default function Tareas({ token, onLogout }) {
  const [tareas, setTareas] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editTask, setEditTask] = useState(null);
  const [assignTask, setAssignTask] = useState(null);
  const [compañero, setCompañero] = useState("");
  const navigate = useNavigate();
  const cargarTareas = async () => {
    const res = await listarTareas(token);
    setTareas(res.data);
  };

  useEffect(() => {
    cargarTareas();
  }, []);

 
  // ---- EDITAR TAREA ----
const handleEditar = async () => {
  await actualizarTarea(editTask.id, editTask, token);
  setEditTask(null);
  cargarTareas();
};

// ---- MARCAR COMO COMPLETADA ----
const completarTareaClick = async (id) => {
  await completarTarea(id, token);
  cargarTareas();
};

// ---- ELIMINAR ----
const handleEliminar = async (id) => {
  await eliminarTarea(id, token);
  cargarTareas();
};

// ---- ASIGNAR COMPAÑERO ----
const handleAsignar = async () => {
  await asignarTarea(assignTask.id,  Number(compañero), token);
  setAssignTask(null);
  setCompañero("");
  cargarTareas();
};

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex justify-between mb-4">
        <h2 className="text-2xl font-bold">Mis Tareas</h2>

      <button
            className="bg-gray-800 text-white px-6 py-3 rounded-xl font-semibold shadow-md hover:bg-gray-900 transition"
            onClick={() => navigate("/Dashboard")}
          >
            salir
          </button>
      </div>

      <button
        onClick={() => setShowForm(true)}
        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
      >
        + Nueva Tarea
      </button>

      {showForm && (
        <CrearTarea
          token={token}
          onClose={() => {
            setShowForm(false);
            cargarTareas();
          }}
        />
      )}

      {/* -------- TABLA DE TAREAS -------- */}
      <div className="mt-6 bg-white shadow rounded-lg overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="px-4 py-2">Título</th>
              <th className="px-4 py-2">Categoría</th>
              <th className="px-4 py-2">Estado</th>
              <th className="px-4 py-2">Asignado a</th>
              <th className="px-4 py-2 text-center">Acciones</th>
            </tr>
          </thead>

          <tbody>
            {tareas.map((tarea) => (
              <tr key={tarea.id} className="border-b">
                <td className="px-4 py-2">{tarea.titulo}</td>
                <td className="px-4 py-2 capitalize">{tarea.categoria}</td>
                <td className="px-4 py-2">
                  {tarea.estado === "completada" ? (
                    <span className="text-green-600 font-semibold">✔ Completada</span>
                  ) : (
                    <span className="text-yellow-600 font-semibold">Pendiente</span>
                  )}
                </td>
                <td className="px-4 py-2">
                  {tarea.asignado_a || "—"}
                </td>
                <td className="px-4 py-2 text-center space-x-2">
                  
                  <button
                    className="bg-blue-500 text-white px-3 py-1 rounded"
                    onClick={() => setEditTask(tarea)}
                  >
                    Editar
                  </button>

                  <button
                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                   onClick={() => completarTareaClick(tarea.id)}

                    disabled={tarea.estado === "completada"}
                  >
                    ✔
                  </button>

                  <button
                    className="bg-purple-500 text-white px-3 py-1 rounded"
                    onClick={() => setAssignTask(tarea)}
                  >
                    Asignar
                  </button>

                  <button
                    className="bg-red-600 text-white px-3 py-1 rounded"
                    onClick={() => handleEliminar(tarea.id)}
                  >
                    Eliminar
                  </button>

                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ---- MODAL EDITAR ---- */}
      {editTask && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
          <div className="bg-white p-6 rounded-xl w-96 shadow-lg">
            <h2 className="text-xl font-bold mb-4">Editar Tarea</h2>

            <input
              className="border w-full p-2 rounded mb-3"
              value={editTask.titulo}
              onChange={(e) =>
                setEditTask({ ...editTask, titulo: e.target.value })
              }
            />

            <textarea
              className="border w-full p-2 rounded mb-3"
              value={editTask.descripcion}
              rows="3"
              onChange={(e) =>
                setEditTask({ ...editTask, descripcion: e.target.value })
              }
            />

            <div className="flex justify-end gap-2">
              <button
                className="bg-gray-500 text-white px-3 py-1 rounded"
                onClick={() => setEditTask(null)}
              >
                Cancelar
              </button>
              <button
                className="bg-blue-600 text-white px-3 py-1 rounded"
                onClick={handleEditar}
              >
                Guardar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ---- MODAL ASIGNAR COMPAÑERO ---- */}
      {assignTask && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
          <div className="bg-white p-6 rounded-xl w-96 shadow-lg">
            <h2 className="text-xl font-bold mb-4">
              Asignar compañero a: {assignTask.titulo}
            </h2>

            <input
  className="border w-full p-2 rounded mb-3"
  placeholder="ID del usuario"
  value={compañero}
  onChange={(e) => setCompañero(e.target.value)}
/>


           
            <div className="flex justify-end gap-2">
              <button
                className="bg-gray-500 text-white px-3 py-1 rounded"
                onClick={() => setAssignTask(null)}
              >
                Cancelar
              </button>

              <button
                className="bg-purple-600 text-white px-3 py-1 rounded"
                onClick={handleAsignar}
              >
                Asignar
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
