import axios from "axios";


// Dirección del backend
const API_URL = process.env.REACT_APP_API_URL || "http://127.0.0.1:8000/api";

const axiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});


// --- AUTENTICACIÓN --- //

// Registrar usuario
export const registerUser = async (payload) => {
  const resp = await axiosInstance.post("/usuarios/register/", payload);
  return resp.data;
};

// Login
export const loginUser = async (payload) => {
  const resp = await axiosInstance.post("/usuarios/login/", payload);
  return resp.data;
};

// Perfil opcional
export const fetchProfile = async (accessToken) => {
  const resp = await axios.get(`${API_URL}/usuarios/me/`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
  return resp.data;
};

// --- TAREAS --- //

// Listar tareas
export const listarTareas = (token) =>
  axiosInstance.get("/tareas/", {
    headers: { Authorization: `Bearer ${token}` },
  });

// Crear tarea
export const crearTarea = (token, data) =>
  axiosInstance.post("/tareas/", data, {
    headers: { Authorization: `Bearer ${token}` },
  });

// ELIMINAR TAREA
export const eliminarTarea = (id, token) =>
  axiosInstance.delete(`/tareas/${id}/`, {
    headers: { Authorization: `Bearer ${token}` },
  });

// ACTUALIZAR TAREA
export const actualizarTarea = (id, data, token) =>
  axiosInstance.put(`/tareas/${id}/`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });

// COMPLETAR TAREA
export const completarTarea = (id, token) =>
  axiosInstance.patch(`/tareas/${id}/completar/`, {}, {
    headers: { Authorization: `Bearer ${token}` },
  });


export const asignarTarea = (id, usuarioId, token) =>
  axiosInstance.patch(`/tareas/${id}/asignar/`,
    { asignado: usuarioId },
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );



export default axiosInstance;
