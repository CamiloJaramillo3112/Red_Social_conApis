import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { loginWithApi } from '../services/authApi'
import { completeApiLogin, getUsers, isApiAuthMode, loginUser } from '../utils/auth'

function Login() {
  const [navOpen, setNavOpen] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const apiMode = isApiAuthMode()

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
  })

  useEffect(() => {
    if (location.state?.registeredEmail) {
      setValue('email', location.state.registeredEmail)
    }

    if (location.state?.message) {
      setSuccess(location.state.message)
    }
  }, [location.state, setValue])

  const onSubmit = async (formData) => {
    setError('')
    setSuccess('')

    try {
      setLoading(true)

      if (apiMode) {
        const data = await loginWithApi({ correo: formData.email, password: formData.password })
        const result = completeApiLogin(data)
        setSuccess(`Bienvenido, ${result.user.nombre}.`)
        navigate('/perfil')
        return
      }

      const registeredUsers = getUsers()
      if (!registeredUsers.length) {
        setError('Primero debes registrar un usuario para poder iniciar sesión.')
        return
      }

      const result = loginUser({ correo: formData.email, password: formData.password })
      if (!result.ok) {
        setError(result.message)
        return
      }

      setSuccess(`Bienvenido, ${result.user.nombre}.`)
      navigate('/perfil')
    } catch (apiError) {
      setError(apiError.message || 'No fue posible iniciar sesión.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w3-theme-l5" style={{ minHeight: '100vh' }}>
      <div className="w3-top">
        <div className="w3-bar w3-theme-d2 w3-left-align w3-large">
          <button
            className="w3-bar-item w3-button w3-hide-medium w3-hide-large w3-right w3-padding-large w3-hover-white w3-large w3-theme-d2"
            onClick={() => setNavOpen(!navOpen)}
          >
            <i className="fa fa-bars"></i>
          </button>

          <Link to="/" className="w3-bar-item w3-button w3-padding-large w3-theme-d4">
            <i className="fa fa-home w3-margin-right"></i>
            Logo
          </Link>

          <Link
            to="/login"
            className="w3-bar-item w3-button w3-hide-small w3-padding-large w3-hover-white"
          >
            <i className="fa fa-sign-in"></i> Iniciar sesión
          </Link>

          <Link
            to="/registro"
            className="w3-bar-item w3-button w3-hide-small w3-padding-large w3-hover-white"
          >
            <i className="fa fa-user-plus"></i> Registrarse
          </Link>
        </div>
      </div>

      <div
        className={`w3-bar-block w3-theme-d2 w3-hide-large w3-hide-medium w3-large ${
          navOpen ? 'w3-show' : 'w3-hide'
        }`}
      >
        <Link to="/" className="w3-bar-item w3-button w3-padding-large">
          Inicio
        </Link>
        <Link to="/login" className="w3-bar-item w3-button w3-padding-large">
          Iniciar sesión
        </Link>
        <Link to="/registro" className="w3-bar-item w3-button w3-padding-large">
          Registrarse
        </Link>
      </div>

      <div className="w3-container w3-content" style={{ maxWidth: '500px', marginTop: '100px' }}>
        <div className="w3-card-4 w3-round-xlarge w3-white">
          <div className="w3-container w3-theme-d2 w3-round-xlarge w3-padding-16">
            <h2 className="w3-center">Iniciar sesión</h2>
            <p className="w3-center w3-small">
              {apiMode
                ? 'Modo API activo: el usuario se valida contra el backend Node + MySQL.'
                : 'Modo LocalStorage: usa un usuario creado desde el formulario de registro.'}
            </p>
          </div>

          <form className="w3-container w3-padding-24" onSubmit={handleSubmit(onSubmit)} noValidate>
            {error && (
              <div className="w3-panel w3-pale-red w3-leftbar w3-border-red w3-round">
                <p>{error}</p>
              </div>
            )}

            {success && (
              <div className="w3-panel w3-pale-green w3-leftbar w3-border-green w3-round">
                <p>{success}</p>
              </div>
            )}

            {apiMode && (
              <div className="w3-panel w3-pale-blue w3-leftbar w3-border-blue w3-round">
                <p>
                  Este formulario envía <strong>email</strong> y <strong>contrasena</strong> al
                  backend en <strong>/api/auth/login</strong>.
                </p>
              </div>
            )}

            <div className="w3-section">
              <label>
                <i className="fa fa-envelope"></i> Correo electrónico
              </label>
              <input
                className="w3-input w3-border w3-round"
                type="email"
                placeholder="tu@email.com"
                {...register('email', {
                  required: 'Debes escribir tu correo electrónico.',
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: 'Escribe un correo válido.',
                  },
                })}
              />
              {errors.email && <small className="w3-text-red">{errors.email.message}</small>}
            </div>

            <div className="w3-section">
              <label>
                <i className="fa fa-lock"></i> Contraseña
              </label>
              <input
                className="w3-input w3-border w3-round"
                type="password"
                placeholder="********"
                {...register('password', {
                  required: 'Debes escribir tu contraseña.',
                  minLength: {
                    value: 4,
                    message: 'La contraseña debe tener mínimo 4 caracteres.',
                  },
                })}
              />
              {errors.password && <small className="w3-text-red">{errors.password.message}</small>}
            </div>

            <button
              type="submit"
              className="w3-button w3-theme-d2 w3-round w3-block w3-section"
              disabled={loading}
            >
              <i className="fa fa-sign-in"></i> {loading ? 'Ingresando...' : 'Ingresar'}
            </button>

            <p className="w3-center">
              ¿No tienes cuenta? <Link to="/registro">Regístrate</Link>.
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Login
