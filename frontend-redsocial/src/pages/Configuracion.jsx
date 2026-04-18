import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getCurrentUser, logoutUser, updateCurrentUser } from '../utils/auth'

function Configuracion() {
  const [navOpen, setNavOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('General')
  const navigate = useNavigate()
  const currentUser = getCurrentUser()

  const [general, setGeneral] = useState({
    nombre: currentUser?.nombre || '',
    correo: currentUser?.correo || '',
    bio: currentUser?.bio || 'Diseñador UI/UX. Amante del café.',
  })
  const [success, setSuccess] = useState('')

  const [privacidad, setPrivacidad] = useState({
    perfil: 'Solo amigos',
    solicitudes: 'Amigos de amigos',
    password: '',
  })

  const [notificaciones, setNotificaciones] = useState({
    correo: true,
    mensajes: true,
    cumpleanos: false,
    grupos: true,
  })

  const handleLogout = () => {
    logoutUser()
    navigate('/login')
  }

  const handleSaveProfile = () => {
    const updatedUser = {
      ...currentUser,
      nombre: general.nombre,
      correo: general.correo,
      bio: general.bio,
    }

    updateCurrentUser(updatedUser)
    setSuccess('Cambios guardados correctamente.')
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
            to="/perfil"
            className="w3-bar-item w3-button w3-hide-small w3-padding-large w3-hover-white"
          >
            <i className="fa fa-user"></i>
          </Link>

          <Link
            to="/chat"
            className="w3-bar-item w3-button w3-hide-small w3-padding-large w3-hover-white"
          >
            <i className="fa fa-envelope"></i>
          </Link>

          <div className="w3-dropdown-hover w3-hide-small">
            <button className="w3-button w3-padding-large">
              <i className="fa fa-bell"></i>
              <span className="w3-badge w3-right w3-small w3-green">3</span>
            </button>
            <div className="w3-dropdown-content w3-card-4 w3-bar-block" style={{ width: '300px' }}>
              <span className="w3-bar-item w3-button">Una nueva solicitud de amistad</span>
              <span className="w3-bar-item w3-button">John Doe publicó en tu muro</span>
              <span className="w3-bar-item w3-button">Jane le gusta tu publicación</span>
            </div>
          </div>

          <Link
            to="/configuracion"
            className="w3-bar-item w3-button w3-hide-small w3-right w3-padding-large w3-hover-white"
          >
            <i className="fa fa-cog"></i>
          </Link>

          <Link
            to="/perfil"
            className="w3-bar-item w3-button w3-hide-small w3-right w3-padding-large w3-hover-white"
          >
            <img
              src="https://www.w3schools.com/w3images/avatar2.png"
              className="w3-circle"
              style={{ height: '23px', width: '23px' }}
              alt="Avatar"
            />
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
        <Link to="/perfil" className="w3-bar-item w3-button w3-padding-large">
          Perfil
        </Link>
        <Link to="/chat" className="w3-bar-item w3-button w3-padding-large">
          Mensajes
        </Link>
        <Link to="/configuracion" className="w3-bar-item w3-button w3-padding-large">
          Configuración
        </Link>
      </div>

      <div className="w3-container w3-content" style={{ maxWidth: '1000px', marginTop: '80px' }}>
        <div className="w3-card w3-round w3-white">
          <div className="w3-container w3-padding-16 w3-theme-d2">
            <h2>
              <i className="fa fa-cogs"></i> Configuración de la cuenta
            </h2>
          </div>

          <div className="w3-bar w3-theme-l4">
            <button
              className={`w3-bar-item w3-button ${activeTab === 'General' ? 'w3-theme-d1' : ''}`}
              onClick={() => setActiveTab('General')}
            >
              General
            </button>

            <button
              className={`w3-bar-item w3-button ${activeTab === 'Privacidad' ? 'w3-theme-d1' : ''}`}
              onClick={() => setActiveTab('Privacidad')}
            >
              Privacidad
            </button>

            <button
              className={`w3-bar-item w3-button ${activeTab === 'Notificaciones' ? 'w3-theme-d1' : ''}`}
              onClick={() => setActiveTab('Notificaciones')}
            >
              Notificaciones
            </button>
          </div>

          {activeTab === 'General' && (
            <div className="w3-container w3-padding-24">
              <h4>Información personal</h4>

              {success && (
                <div className="w3-panel w3-pale-green w3-leftbar w3-border-green w3-round">
                  <p>{success}</p>
                </div>
              )}

              <div className="w3-section">
                <label>Nombre</label>
                <input
                  className="w3-input w3-border w3-round"
                  type="text"
                  value={general.nombre}
                  onChange={(e) => setGeneral({ ...general, nombre: e.target.value })}
                />
              </div>

              <div className="w3-section">
                <label>Correo electrónico</label>
                <input
                  className="w3-input w3-border w3-round"
                  type="email"
                  value={general.correo}
                  onChange={(e) => setGeneral({ ...general, correo: e.target.value })}
                />
              </div>

              <div className="w3-section">
                <label>Biografía</label>
                <textarea
                  className="w3-input w3-border w3-round"
                  rows="3"
                  value={general.bio}
                  onChange={(e) => setGeneral({ ...general, bio: e.target.value })}
                />
              </div>

              <button className="w3-button w3-theme-d2 w3-round" onClick={handleSaveProfile}>
                <i className="fa fa-save"></i> Guardar cambios
              </button>
            </div>
          )}

          {activeTab === 'Privacidad' && (
            <div className="w3-container w3-padding-24">
              <h4>Privacidad</h4>

              <div className="w3-section">
                <label>Quién puede ver tu perfil</label>
                <select
                  className="w3-select w3-border w3-round"
                  value={privacidad.perfil}
                  onChange={(e) => setPrivacidad({ ...privacidad, perfil: e.target.value })}
                >
                  <option>Solo amigos</option>
                  <option>Público</option>
                  <option>Privado</option>
                </select>
              </div>

              <div className="w3-section">
                <label>Quién puede enviarte solicitudes</label>
                <select
                  className="w3-select w3-border w3-round"
                  value={privacidad.solicitudes}
                  onChange={(e) => setPrivacidad({ ...privacidad, solicitudes: e.target.value })}
                >
                  <option>Amigos de amigos</option>
                  <option>Cualquiera</option>
                  <option>Nadie</option>
                </select>
              </div>

              <div className="w3-section">
                <label>Cambiar contraseña</label>
                <input
                  className="w3-input w3-border w3-round"
                  type="password"
                  placeholder="Nueva contraseña"
                  value={privacidad.password}
                  onChange={(e) => setPrivacidad({ ...privacidad, password: e.target.value })}
                />
              </div>
            </div>
          )}

          {activeTab === 'Notificaciones' && (
            <div className="w3-container w3-padding-24">
              <h4>Preferencias de notificación</h4>

              <p>
                <input
                  className="w3-check"
                  type="checkbox"
                  checked={notificaciones.correo}
                  onChange={(e) => setNotificaciones({ ...notificaciones, correo: e.target.checked })}
                />{' '}
                Notificaciones por correo
              </p>
              <p>
                <input
                  className="w3-check"
                  type="checkbox"
                  checked={notificaciones.mensajes}
                  onChange={(e) => setNotificaciones({ ...notificaciones, mensajes: e.target.checked })}
                />{' '}
                Avisarme de mensajes nuevos
              </p>
              <p>
                <input
                  className="w3-check"
                  type="checkbox"
                  checked={notificaciones.cumpleanos}
                  onChange={(e) => setNotificaciones({ ...notificaciones, cumpleanos: e.target.checked })}
                />{' '}
                Recordatorios de cumpleaños
              </p>
              <p>
                <input
                  className="w3-check"
                  type="checkbox"
                  checked={notificaciones.grupos}
                  onChange={(e) => setNotificaciones({ ...notificaciones, grupos: e.target.checked })}
                />{' '}
                Actividad en grupos
              </p>
            </div>
          )}

          <div className="w3-container w3-padding-24">
            <button className="w3-button w3-red w3-round" onClick={handleLogout}>
              <i className="fa fa-sign-out"></i> Cerrar sesión
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Configuracion
