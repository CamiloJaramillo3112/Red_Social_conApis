import { useState } from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  const [navOpen, setNavOpen] = useState(false)

  return (
    <>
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

          <Link to="/" className="w3-bar-item w3-button w3-hide-small w3-padding-large w3-hover-white" title="Inicio">
            <i className="fa fa-globe"></i>
          </Link>

          <Link to="/perfil" className="w3-bar-item w3-button w3-hide-small w3-padding-large w3-hover-white" title="Perfil">
            <i className="fa fa-user"></i>
          </Link>

          <Link to="/chat" className="w3-bar-item w3-button w3-hide-small w3-padding-large w3-hover-white" title="Mensajes">
            <i className="fa fa-envelope"></i>
          </Link>

          <div className="w3-dropdown-hover w3-hide-small">
            <button className="w3-button w3-padding-large" title="Notificaciones">
              <i className="fa fa-bell"></i>
              <span className="w3-badge w3-right w3-small w3-green">3</span>
            </button>
            <div className="w3-dropdown-content w3-card-4 w3-bar-block" style={{ width: '300px' }}>
              <span className="w3-bar-item w3-button">Nueva solicitud de amistad</span>
              <span className="w3-bar-item w3-button">Publicaron en tu muro</span>
              <span className="w3-bar-item w3-button">Le dieron like a tu publicación</span>
            </div>
          </div>

          <Link to="/perfil" className="w3-bar-item w3-button w3-hide-small w3-right w3-padding-large w3-hover-white" title="Mi cuenta">
            <img
              src="https://www.w3schools.com/w3images/avatar2.png"
              className="w3-circle"
              style={{ height: '23px', width: '23px' }}
              alt="Avatar"
            />
          </Link>
        </div>
      </div>

      <div className={`w3-bar-block w3-theme-d2 w3-hide-large w3-hide-medium w3-large ${navOpen ? 'w3-show' : 'w3-hide'}`}>
        <Link to="/" className="w3-bar-item w3-button w3-padding-large">Inicio</Link>
        <Link to="/grupos" className="w3-bar-item w3-button w3-padding-large">Grupos</Link>
        <Link to="/chat" className="w3-bar-item w3-button w3-padding-large">Chat</Link>
        <Link to="/perfil" className="w3-bar-item w3-button w3-padding-large">Mi Perfil</Link>
      </div>
    </>
  )
}

export default Navbar