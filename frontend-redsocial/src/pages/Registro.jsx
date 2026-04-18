import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { registerWithApi } from '../services/authApi'
import { isApiAuthMode, registerUser } from '../utils/auth'

function Registro() {
  const [navOpen, setNavOpen] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const apiMode = isApiAuthMode()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      nombre: '',
      correo: '',
      password: '',
      fechaNacimiento: '2000-01-01',
      genero: '',
    },
  })

  const onSubmit = async (formData) => {
    setError('')

    try {
      setLoading(true)

      if (apiMode) {
        const data = await registerWithApi(formData)
        navigate('/login', {
          state: {
            registeredEmail: formData.correo,
            message: data?.msg || 'Usuario registrado con éxito. Ahora inicia sesión.',
          },
        })
        return
      }

      const result = registerUser(formData)
      if (!result.ok) {
        setError(result.message)
        return
      }

      navigate('/login', {
        state: {
          registeredEmail: formData.correo,
          message: 'Usuario registrado en LocalStorage. Ahora inicia sesión.',
        },
      })
    } catch (apiError) {
      setError(apiError.message || 'No fue posible registrar el usuario en la API.')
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
            <i className="fa fa-home w3-margin-right"></i>Logo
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

      <div className="w3-container w3-content" style={{ maxWidth: '600px', marginTop: '100px' }}>
        <div className="w3-card-4 w3-round-xlarge w3-white">
          <div className="w3-container w3-theme-d2 w3-round-xlarge w3-padding-16">
            <h2 className="w3-center">Crear cuenta</h2>
            <p className="w3-center w3-small">
              Formulario construido con <strong>React Hook Form</strong> para validar mejor los datos.
            </p>
            {apiMode && (
              <p className="w3-center w3-small">
                Modo API activo: el registro usa el backend y luego te envía al login.
              </p>
            )}
          </div>

          <form className="w3-container w3-padding-24" onSubmit={handleSubmit(onSubmit)} noValidate>
            {error && (
              <div className="w3-panel w3-pale-red w3-leftbar w3-border-red w3-round">
                <p>{error}</p>
              </div>
            )}

            <div className="w3-section">
              <label>
                <i className="fa fa-user"></i> Nombre completo
              </label>
              <input
                className="w3-input w3-border w3-round"
                type="text"
                placeholder="Juan Pérez"
                {...register('nombre', {
                  required: 'El nombre es obligatorio.',
                  minLength: {
                    value: 3,
                    message: 'El nombre debe tener mínimo 3 caracteres.',
                  },
                })}
              />
              {errors.nombre && <small className="w3-text-red">{errors.nombre.message}</small>}
            </div>

            <div className="w3-section">
              <label>
                <i className="fa fa-envelope"></i> Correo electrónico
              </label>
              <input
                className="w3-input w3-border w3-round"
                type="email"
                placeholder="tu@email.com"
                {...register('correo', {
                  required: 'El correo es obligatorio.',
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: 'Escribe un correo válido.',
                  },
                })}
              />
              {errors.correo && <small className="w3-text-red">{errors.correo.message}</small>}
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
                  required: 'La contraseña es obligatoria.',
                  minLength: {
                    value: 4,
                    message: 'La contraseña debe tener mínimo 4 caracteres.',
                  },
                })}
              />
              {errors.password && <small className="w3-text-red">{errors.password.message}</small>}
            </div>

            <div className="w3-section">
              <label>
                <i className="fa fa-calendar"></i> Fecha de nacimiento
              </label>
              <input
                className="w3-input w3-border w3-round"
                type="date"
                {...register('fechaNacimiento', {
                  required: 'La fecha de nacimiento es obligatoria.',
                })}
              />
              {errors.fechaNacimiento && (
                <small className="w3-text-red">{errors.fechaNacimiento.message}</small>
              )}
            </div>

            <div className="w3-section">
              <label>
                <i className="fa fa-venus-mars"></i> Género
              </label>
              <select
                className="w3-select w3-border w3-round"
                {...register('genero', {
                  required: 'Selecciona un género.',
                })}
              >
                <option value="">Selecciona</option>
                <option value="Hombre">Hombre</option>
                <option value="Mujer">Mujer</option>
                <option value="Otro">Otro</option>
              </select>
              {errors.genero && <small className="w3-text-red">{errors.genero.message}</small>}
            </div>

            <div className="w3-panel w3-pale-blue w3-leftbar w3-border-blue w3-round">
              <p>
                En modo API este formulario envía: <strong>nombre</strong>, <strong>email</strong>,
                <strong> contrasena</strong>, <strong>fecha_nacimiento</strong> y <strong>genero</strong>.
              </p>
            </div>

            <div className="w3-section">
              <button
                type="submit"
                className="w3-button w3-theme-d2 w3-round w3-block w3-section"
                disabled={loading}
              >
                <i className="fa fa-user-plus"></i> {loading ? 'Registrando...' : 'Registrarse'}
              </button>
            </div>

            <p className="w3-center">
              ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>.
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Registro
