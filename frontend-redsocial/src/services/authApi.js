const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'
const LOGIN_ENDPOINT = import.meta.env.VITE_LOGIN_ENDPOINT || '/auth/login'
const REGISTER_ENDPOINT = import.meta.env.VITE_REGISTER_ENDPOINT || '/auth/register'

async function postJson(endpoint, payload) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  })

  let data = null
  try {
    data = await response.json()
  } catch {
    data = null
  }

  if (!response.ok) {
    throw new Error(data?.message || data?.msg || 'La API respondió con un error.')
  }

  return data || {}
}

export async function loginWithApi({ correo, password }) {
  return postJson(LOGIN_ENDPOINT, {
    email: correo,
    contrasena: password,
  })
}

export async function registerWithApi(userData) {
  return postJson(REGISTER_ENDPOINT, {
    nombre: userData.nombre,
    email: userData.correo,
    contrasena: userData.password,
    fecha_nacimiento: userData.fechaNacimiento,
    genero: userData.genero,
  })
}

export const authApiConfig = {
  API_URL,
  LOGIN_ENDPOINT,
  REGISTER_ENDPOINT,
}
