import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getCurrentUser, logoutUser } from '../utils/auth'

function Perfil() {
  const [navOpen, setNavOpen] = useState(false)
  const user = useMemo(() => getCurrentUser(), [])
  const [nuevoEstado, setNuevoEstado] = useState('')
  const navigate = useNavigate()

  const formatearFecha = (fecha) => {
    if (!fecha) return 'Sin fecha registrada'

    try {
      if (typeof fecha === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(fecha)) {
        const [anio, mes, dia] = fecha.split('-')
        return `${dia}/${mes}/${anio}`
      }

      const fechaObj = new Date(fecha)

      if (Number.isNaN(fechaObj.getTime())) {
        return 'Sin fecha registrada'
      }

      return new Intl.DateTimeFormat('es-CO', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        timeZone: 'UTC',
      }).format(fechaObj)
    } catch {
      return 'Sin fecha registrada'
    }
  }

  const handleUsuario = (user?.correo || 'usuario').split('@')[0]

  const [publicaciones, setPublicaciones] = useState([
    {
      id: 1,
      autor: user?.nombre || 'Usuario',
      tiempo: 'Hace 2 horas',
      texto: '¡Ya quedó funcionando mi login en React! 🚀',
      imagen: 'https://www.w3schools.com/w3images/nature.jpg',
    },
    {
      id: 2,
      autor: user?.nombre || 'Usuario',
      tiempo: 'Ayer',
      texto: 'Probando rutas protegidas y LocalStorage en mi app RedSocial.',
      imagen: '',
    },
  ])

  const handlePublicar = () => {
    const texto = nuevoEstado.trim()
    if (!texto) return

    const nuevaPublicacion = {
      id: Date.now(),
      autor: user?.nombre || 'Usuario',
      tiempo: 'Ahora',
      texto,
      imagen: '',
    }

    setPublicaciones((prev) => [nuevaPublicacion, ...prev])
    setNuevoEstado('')
  }

  const handleLogout = () => {
    logoutUser()
    navigate('/login')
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
            title="Perfil"
          >
            <i className="fa fa-user"></i>
          </Link>

          <Link
            to="/chat"
            className="w3-bar-item w3-button w3-hide-small w3-padding-large w3-hover-white"
            title="Mensajes"
          >
            <i className="fa fa-envelope"></i>
          </Link>

          <div className="w3-dropdown-hover w3-hide-small">
            <button className="w3-button w3-padding-large" title="Notificaciones">
              <i className="fa fa-bell"></i>
              <span className="w3-badge w3-right w3-small w3-green">3</span>
            </button>
            <div className="w3-dropdown-content w3-card-4 w3-bar-block" style={{ width: '300px' }}>
              <span className="w3-bar-item w3-button">Una nueva solicitud de amistad</span>
              <span className="w3-bar-item w3-button">Te dieron like a una publicación</span>
              <span className="w3-bar-item w3-button">Tienes mensajes sin leer</span>
            </div>
          </div>

          <Link
            to="/configuracion"
            className="w3-bar-item w3-button w3-hide-small w3-right w3-padding-large w3-hover-white"
            title="Configuración"
          >
            <i className="fa fa-cog"></i>
          </Link>

          <Link
            to="/perfil"
            className="w3-bar-item w3-button w3-hide-small w3-right w3-padding-large w3-hover-white"
            title="Mi cuenta"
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
        <Link to="/grupos" className="w3-bar-item w3-button w3-padding-large">
          Grupos
        </Link>
      </div>

      <div className="w3-container w3-content" style={{ maxWidth: '1400px', marginTop: '80px' }}>
        <div className="w3-row">
          <div className="w3-col m3">
            <div className="w3-card w3-round w3-white">
              <div className="w3-container">
                <h4 className="w3-center">Mi perfil</h4>
                <p className="w3-center">
                  <img
                    src="https://www.w3schools.com/w3images/avatar3.png"
                    className="w3-circle"
                    style={{ height: '106px', width: '106px' }}
                    alt="Avatar"
                  />
                </p>
                <hr />
                <p>
                  <i className="fa fa-user fa-fw w3-margin-right w3-text-theme"></i>{' '}
                  {user?.nombre || 'Usuario'}
                </p>
                <p>
                  <i className="fa fa-envelope fa-fw w3-margin-right w3-text-theme"></i>{' '}
                  {user?.correo || 'Sin correo'}
                </p>
                <p>
                  <i className="fa fa-birthday-cake fa-fw w3-margin-right w3-text-theme"></i>{' '}
                  {formatearFecha(user?.fechaNacimiento)}
                </p>
                <p>
                  <i className="fa fa-venus-mars fa-fw w3-margin-right w3-text-theme"></i>{' '}
                  {user?.genero || 'Sin género registrado'}
                </p>

                <button className="w3-button w3-block w3-theme-d2 w3-margin-bottom">
                  <i className="fa fa-pencil"></i> Editar perfil
                </button>

                <button onClick={handleLogout} className="w3-button w3-block w3-red w3-margin-bottom">
                  <i className="fa fa-sign-out"></i> Cerrar sesión
                </button>
              </div>
            </div>

            <br />

            <div className="w3-card w3-round w3-white">
              <div className="w3-container">
                <p><i className="fa fa-camera"></i> Fotos</p>
                <div className="w3-row-padding">
                  <div className="w3-third">
                    <img
                      src="https://www.w3schools.com/w3images/lights.jpg"
                      style={{ width: '100%' }}
                      className="w3-margin-bottom"
                      alt="foto 1"
                    />
                  </div>
                  <div className="w3-third">
                    <img
                      src="https://www.w3schools.com/w3images/nature.jpg"
                      style={{ width: '100%' }}
                      className="w3-margin-bottom"
                      alt="foto 2"
                    />
                  </div>
                  <div className="w3-third">
                    <img
                      src="https://www.w3schools.com/w3images/mountains.jpg"
                      style={{ width: '100%' }}
                      className="w3-margin-bottom"
                      alt="foto 3"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="w3-col m7">
            <div className="w3-card w3-round w3-white w3-margin-bottom">
              <img
                src="https://www.w3schools.com/w3images/forest.jpg"
                alt="Portada"
                style={{ width: '100%', maxHeight: '200px', objectFit: 'cover' }}
              />
              <div className="w3-container w3-padding">
                <h3>
                  {user?.nombre || 'Usuario'}{' '}
                  <span className="w3-opacity w3-medium">@{handleUsuario}</span>
                </h3>
                <p>{user?.bio || 'Bienvenido a tu perfil de RedSocial.'}</p>
              </div>
            </div>

            <div className="w3-card w3-round w3-white w3-margin-bottom">
              <div className="w3-container w3-padding">
                <h6 className="w3-opacity">¿Qué estás pensando?</h6>
                <textarea
                  className="w3-input w3-border w3-padding"
                  rows="3"
                  value={nuevoEstado}
                  onChange={(e) => setNuevoEstado(e.target.value)}
                  placeholder="Escribe una publicación..."
                />
                <button
                  type="button"
                  className="w3-button w3-theme-d2 w3-margin-top"
                  onClick={handlePublicar}
                  disabled={!nuevoEstado.trim()}
                >
                  <i className="fa fa-pencil"></i> Publicar
                </button>
              </div>
            </div>

            {publicaciones.map((publicacion) => (
              <div key={publicacion.id} className="w3-card w3-round w3-white w3-margin-bottom">
                <div className="w3-container w3-padding">
                  <h4>{publicacion.autor}</h4>
                  <p className="w3-opacity">{publicacion.tiempo}</p>
                  <hr />
                  <p>{publicacion.texto}</p>
                  {publicacion.imagen && (
                    <img
                      src={publicacion.imagen}
                      alt="publicación"
                      style={{ width: '100%' }}
                      className="w3-margin-bottom"
                    />
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="w3-col m2">
            <div className="w3-card w3-round w3-white w3-center">
              <div className="w3-container">
                <p>Consejo:</p>
                <img src="https://www.w3schools.com/w3images/avatar6.png" alt="avatar" style={{ width: '50%' }} />
                <p><strong>Tu login ya protege las rutas privadas</strong></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Perfil