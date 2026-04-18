import { useState } from 'react'
import { Link } from 'react-router-dom'

function Chat() {
  const [navOpen, setNavOpen] = useState(false)
  const [mensaje, setMensaje] = useState('')
  const [mensajes, setMensajes] = useState([
    {
      id: 1,
      autor: 'Jane Doe',
      hora: '10:28',
      texto: '¡Hola! ¿Cómo va el diseño?',
      tipo: 'recibido',
    },
    {
      id: 2,
      autor: 'Tú',
      hora: '10:30',
      texto: 'Muy bien, casi terminado. ¿Te gustó la última versión?',
      tipo: 'enviado',
    },
    {
      id: 3,
      autor: 'Jane Doe',
      hora: '10:32',
      texto: 'Sí, está genial. Solo unos ajustes en los colores.',
      tipo: 'recibido',
    },
  ])

  const handleEnviar = (e) => {
    e.preventDefault()

    if (!mensaje.trim()) return

    const nuevoMensaje = {
      id: Date.now(),
      autor: 'Tú',
      hora: 'Ahora',
      texto: mensaje,
      tipo: 'enviado',
    }

    setMensajes([...mensajes, nuevoMensaje])
    setMensaje('')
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

      <div className="w3-container w3-content" style={{ maxWidth: '1200px', marginTop: '80px' }}>
        <div className="w3-row">
          <div className="w3-col m4">
            <div className="w3-card w3-round w3-white">
              <div className="w3-container w3-padding-16 w3-theme-d2">
                <h4>
                  <i className="fa fa-comments"></i> Conversaciones
                </h4>
                <div className="w3-section">
                  <input
                    className="w3-input w3-border w3-round"
                    type="text"
                    placeholder="Buscar mensajes..."
                  />
                </div>
              </div>

              <ul className="w3-ul w3-hoverable">
                <li className="w3-padding-16">
                  <img
                    src="https://www.w3schools.com/w3images/avatar5.png"
                    className="w3-left w3-circle w3-margin-right"
                    style={{ width: '50px' }}
                    alt="Jane Doe"
                  />
                  <span className="w3-large">Jane Doe</span>
                  <br />
                  <span className="w3-opacity">Hola, ¿cómo estás?</span>
                  <span className="w3-right w3-small w3-text-theme">10:30</span>
                </li>

                <li className="w3-padding-16">
                  <img
                    src="https://www.w3schools.com/w3images/avatar6.png"
                    className="w3-left w3-circle w3-margin-right"
                    style={{ width: '50px' }}
                    alt="Angie Jane"
                  />
                  <span className="w3-large">Angie Jane</span>
                  <br />
                  <span className="w3-opacity">¿Viste el nuevo proyecto?</span>
                  <span className="w3-right w3-small w3-text-theme">Ayer</span>
                </li>

                <li className="w3-padding-16 w3-theme-l4">
                  <img
                    src="https://www.w3schools.com/w3images/avatar2.png"
                    className="w3-left w3-circle w3-margin-right"
                    style={{ width: '50px' }}
                    alt="John Doe"
                  />
                  <span className="w3-large">John Doe</span>
                  <br />
                  <span className="w3-opacity">¡Claro! Quedó genial.</span>
                  <span className="w3-right w3-small w3-text-theme">Ayer</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="w3-col m8">
            <div className="w3-card w3-round w3-white">
              <div className="w3-container w3-padding-16 w3-theme-d2 w3-round-large">
                <h4>
                  <img
                    src="https://www.w3schools.com/w3images/avatar5.png"
                    className="w3-circle"
                    style={{ width: '40px', verticalAlign: 'middle' }}
                    alt="Jane Doe"
                  />{' '}
                  Jane Doe <span className="w3-opacity w3-medium"> · Activa ahora</span>
                </h4>
              </div>

              <div className="w3-container w3-padding-16" style={{ height: '400px', overflowY: 'scroll' }}>
                {mensajes.map((msg) =>
                  msg.tipo === 'recibido' ? (
                    <div
                      key={msg.id}
                      className="w3-panel w3-leftbar w3-border-blue w3-theme-l5 w3-round-large"
                      style={{ maxWidth: '80%' }}
                    >
                      <p>
                        <strong>{msg.autor}</strong> <span className="w3-opacity">{msg.hora}</span>
                      </p>
                      <p>{msg.texto}</p>
                    </div>
                  ) : (
                    <div
                      key={msg.id}
                      className="w3-panel w3-rightbar w3-border-green w3-theme-l4 w3-round-large w3-right"
                      style={{ maxWidth: '80%' }}
                    >
                      <p>
                        <strong>{msg.autor}</strong> <span className="w3-opacity">{msg.hora}</span>
                      </p>
                      <p>{msg.texto}</p>
                    </div>
                  ),
                )}
              </div>

              <div className="w3-container w3-padding-16 w3-border-top">
                <form onSubmit={handleEnviar}>
                  <div className="w3-row">
                    <div className="w3-col s9">
                      <input
                        className="w3-input w3-border w3-round"
                        type="text"
                        placeholder="Escribe un mensaje..."
                        value={mensaje}
                        onChange={(e) => setMensaje(e.target.value)}
                      />
                    </div>
                    <div className="w3-col s3">
                      <button type="submit" className="w3-button w3-theme-d2 w3-round w3-block">
                        <i className="fa fa-paper-plane"></i> Enviar
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      <br />

      <footer className="w3-container w3-theme-d3 w3-padding-16">
        <h5>RedSocial © 2025</h5>
      </footer>
    </div>
  )
}

export default Chat