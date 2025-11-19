import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import CrearTarea from "../pages/crearTarea";
import { listarTareas } from "../services/api";

function Dashboard() {
  const email = localStorage.getItem("user_email") || "Usuario";
  const token = localStorage.getItem("access_token");
  const navigate = useNavigate();

  const [total, setTotal] = useState(0);
  const [pendientes, setPendientes] = useState(0);
  const [completada, setCompletada] = useState(0);
  const [showForm, setShowForm] = useState(false);

  // Cargar estadísticas desde backend
  const cargarEstadisticas = async () => {
    try {
      const res = await listarTareas(token);
      const tareas = res.data;

      setTotal(tareas.length);
      setPendientes(tareas.filter(t => t.estado !== "completada").length);
      setCompletada(tareas.filter(t => t.estado == "completada").length);

    } catch (err) {
      console.error("Error cargando estadísticas:", err);
    }
  };

 

  useEffect(() => {
    cargarEstadisticas();
  }, []);

  
  return (

    
    <div className="min-h-screen bg-blue-50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-3xl p-8 rounded-3xl shadow-2xl">

        {/* ENCABEZADO */}
        <h1 className="text-3xl font-bold text-blue-600 text-center mb-2">
          ¡Hola, {email}! 👋
        </h1>
        <p className="text-center text-gray-500 mb-6">
          Bienvenido a tu panel de tareas.
        </p>

        {/* ESTADO DE SESIÓN */}
        <div
          className={`text-center mb-8 p-3 rounded-xl font-semibold ${
            token ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"
          }`}
        >
          {token ? "Sesión activa ✓" : "No tienes token, inicia sesión"}
        </div>

        {/* TARJETAS DE ESTADÍSTICAS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

          <div className="bg-blue-100 p-6 rounded-2xl shadow-md hover:shadow-xl transition">
            <h3 className="text-xl font-bold text-blue-700 mb-1">Total de Tareas</h3>
            <p className="text-4xl font-extrabold text-blue-800">{total}</p>
          </div>

          <div className="bg-yellow-100 p-6 rounded-2xl shadow-md hover:shadow-xl transition">
            <h3 className="text-xl font-bold text-yellow-700 mb-1">Pendientes</h3>
            <p className="text-4xl font-extrabold text-yellow-800">{pendientes}</p>
          </div>

            <div className="bg-red-100 p-6 rounded-2xl shadow-md hover:shadow-xl transition">
            <h3 className="text-xl font-bold text-red-700 mb-1">Completadas</h3>
            <p className="text-4xl font-extrabold text-red-800">{completada}</p>
          </div>



        </div>
        

        {/* ACCIONES */}
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">

          <button
            className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold shadow-md hover:bg-blue-700 transition"
            onClick={() => setShowForm(true)}
          >
            ➕ Crear tarea
          </button>

          <button
            className="bg-gray-800 text-white px-6 py-3 rounded-xl font-semibold shadow-md hover:bg-gray-900 transition"
            onClick={() => navigate("/tareas")}
          >
            📋 Ver tareas
          </button>

           {/* NUEVO BOTÓN DE CERRAR SESIÓN */}
  <button
    className="bg-red-600 text-white px-6 py-3 rounded-xl font-semibold shadow-md hover:bg-red-700 transition"
    onClick={() => {
      localStorage.removeItem("access_token");
      localStorage.removeItem("user_email");
      navigate("/login");
    }}
  >
    🚪 Cerrar sesión
  </button>
        </div>

        {/* MODAL */}
        {showForm && (
          <CrearTarea
            token={token}
            onClose={() => {
              setShowForm(false);
              cargarEstadisticas(); // ← Se actualizan los contadores
            }}
          />
        )}

      </div>
    </div>
  );
}

export default Dashboard;
