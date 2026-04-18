const USERS_KEY = 'users'
const AUTH_USER_KEY = 'authUser'
const AUTH_FLAG_KEY = 'auth'
const AUTH_TOKEN_KEY = 'authToken'
const AUTH_PROVIDER_KEY = 'authProvider'
const USER_NAME_KEY = 'userName'
const USER_EMAIL_KEY = 'userEmail'

const normalizeEmail = (email = '') => email.trim().toLowerCase()

export function getAuthMode() {
  return (import.meta.env.VITE_AUTH_MODE || 'local').toLowerCase()
}

export function isApiAuthMode() {
  return getAuthMode() === 'api'
}

export function getUsers() {
  try {
    const savedUsers = localStorage.getItem(USERS_KEY)
    const parsedUsers = savedUsers ? JSON.parse(savedUsers) : []
    return Array.isArray(parsedUsers) ? parsedUsers : []
  } catch {
    return []
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

function normalizeUser(user = {}) {
  return {
    id: user.id || user._id || Date.now(),
    nombre: user.nombre || user.name || user.username || 'Usuario',
    correo: normalizeEmail(user.correo || user.email || ''),
    password: user.password,
    fechaNacimiento: user.fechaNacimiento || user.fecha_nacimiento || user.birthDate || '',
    genero: user.genero || user.gender || '',
    bio: user.bio || 'Bienvenido a RedSocial 🚀',
  }
}

function setSession(user, options = {}) {
  const normalizedUser = normalizeUser(user)
  const { token = '', provider = 'local' } = options

  localStorage.setItem(AUTH_FLAG_KEY, 'true')
  localStorage.setItem(AUTH_USER_KEY, JSON.stringify(normalizedUser))
  localStorage.setItem(USER_NAME_KEY, normalizedUser.nombre)
  localStorage.setItem(USER_EMAIL_KEY, normalizedUser.correo)
  localStorage.setItem(AUTH_PROVIDER_KEY, provider)

  if (token) {
    localStorage.setItem(AUTH_TOKEN_KEY, token)
  } else {
    localStorage.removeItem(AUTH_TOKEN_KEY)
  }

  return normalizedUser
}

export function registerUser(userData) {
  const users = getUsers()
  const correoNormalizado = normalizeEmail(userData.correo)

  const userExists = users.some((user) => normalizeEmail(user.correo) === correoNormalizado)

  if (userExists) {
    return {
      ok: false,
      message: 'Ya existe una cuenta registrada con este correo.',
    }
  }

  const newUser = normalizeUser({
    id: Date.now(),
    ...userData,
    correo: correoNormalizado,
    bio: 'Nuevo en RedSocial 🚀',
  })

  const updatedUsers = [...users, newUser]
  saveUsers(updatedUsers)

  return {
    ok: true,
    user: newUser,
  }
}

export function loginUser({ correo, password }) {
  const users = getUsers()
  const correoNormalizado = normalizeEmail(correo)

  const user = users.find(
    (item) => normalizeEmail(item.correo) === correoNormalizado && item.password === password,
  )

  if (!user) {
    return {
      ok: false,
      message: 'Correo o contraseña incorrectos.',
    }
  }

  const sessionUser = setSession(user, { provider: 'local' })

  return {
    ok: true,
    user: sessionUser,
  }
}

function extractToken(payload = {}) {
  return (
    payload.token ||
    payload.accessToken ||
    payload.jwt ||
    payload.data?.token ||
    payload.data?.accessToken ||
    payload.data?.jwt ||
    ''
  )
}

function extractApiUser(payload = {}) {
  return payload.user || payload.usuario || payload.data?.user || payload.data?.usuario || payload
}

export function completeApiLogin(payload = {}) {
  const apiUser = extractApiUser(payload)

  if (!apiUser || (!apiUser.email && !apiUser.correo && !payload.email && !payload.correo)) {
    throw new Error('La respuesta de la API no contiene la información del usuario.')
  }

  const sessionUser = setSession(
    {
      ...apiUser,
      correo: apiUser.correo || apiUser.email || payload.correo || payload.email,
      nombre: apiUser.nombre || apiUser.name || apiUser.username || 'Usuario',
      bio: apiUser.bio || 'Sesión iniciada desde la API.',
    },
    {
      token: extractToken(payload),
      provider: 'api',
    },
  )

  return {
    ok: true,
    user: sessionUser,
    token: getAuthToken(),
  }
}

export function getCurrentUser() {
  try {
    const savedUser = localStorage.getItem(AUTH_USER_KEY)
    return savedUser ? JSON.parse(savedUser) : null
  } catch {
    return null
  }
}

export function getAuthToken() {
  return localStorage.getItem(AUTH_TOKEN_KEY) || ''
}

export function getAuthProvider() {
  return localStorage.getItem(AUTH_PROVIDER_KEY) || 'local'
}

export function updateCurrentUser(userData) {
  const normalizedUser = normalizeUser(userData)
  const provider = getAuthProvider()

  if (provider === 'local') {
    const users = getUsers()
    const updatedUsers = users.map((user) => (user.id === normalizedUser.id ? normalizedUser : user))
    saveUsers(updatedUsers)
  }

  setSession(normalizedUser, {
    token: getAuthToken(),
    provider,
  })

  return normalizedUser
}

export function isAuthenticated() {
  return localStorage.getItem(AUTH_FLAG_KEY) === 'true' && !!getCurrentUser()
}

export function logoutUser() {
  localStorage.removeItem(AUTH_FLAG_KEY)
  localStorage.removeItem(AUTH_USER_KEY)
  localStorage.removeItem(USER_NAME_KEY)
  localStorage.removeItem(USER_EMAIL_KEY)
  localStorage.removeItem(AUTH_TOKEN_KEY)
  localStorage.removeItem(AUTH_PROVIDER_KEY)
}
