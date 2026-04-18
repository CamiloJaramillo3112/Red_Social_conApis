import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'

function Grupos() {
  const [navOpen, setNavOpen] = useState(false)
  const [busqueda, setBusqueda] = useState('')

  const [misGrupos] = useState([
    {
      id: 1,
      nombre: 'Diseñadores UI/UX',
      miembros: '1.2k miembros',
      novedades: '15 publicaciones nuevas',
      imagen: 'https://www.w3schools.com/w3images/avatar2.png',
    },
    {
      id: 2,
      nombre: 'Desarrollo Web',
      miembros: '3.4k miembros',
      novedades: '8 publicaciones nuevas',
      imagen: 'https://www.w3schools.com/w3images/avatar5.png',
    },
    {
      id: 3,
      nombre: 'Fotografía Creativa',
      miembros: '856 miembros',
      novedades: '3 publicaciones nuevas',
      imagen: 'https://www.w3schools.com/w3images/avatar6.png',
    },
  ])

  const [gruposSugeridos, setGruposSugeridos] = useState([
    {
      id: 4,
      nombre: 'Viajeros del mundo',
      miembros: '5.1k miembros',
      imagen: 'https://www.w3schools.com/w3images/forest.jpg',
      unido: false,
    },
    {
      id: 5,
      nombre: 'Tecnología y gadgets',
      miembros: '8.2k miembros',
      imagen: 'https://www.w3schools.com/w3images/lights.jpg',
      unido: false,
    },
    {
      id: 6,
      nombre: 'Cocina fácil',
      miembros: '2.7k miembros',
      imagen: 'https://www.w3schools.com/w3images/nature.jpg',
      unido: false,
    },
  ])

  const gruposFiltrados = useMemo(() => {
    return gruposSugeridos.filter((grupo) =>
      grupo.nombre.toLowerCase().includes(busqueda.toLowerCase()),
    )
  }, [busqueda, gruposSugeridos])

  const toggleUnirse = (id) => {
    setGruposSugeridos((prev) =>
      prev.map((grupo) =>
        grupo.id === id ? { ...grupo, unido: !grupo.unido } : grupo,
      ),
    )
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

          <Link
            to="/grupos"
            className="w3-bar-item w3-button w3-hide-small w3-padding-large w3-hover-white"
          >
            <i className="fa fa-users"></i>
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
        <Link to="/grupos" className="w3-bar-item w3-button w3-padding-large">
          Grupos
        </Link>
      </div>

      <div className="w3-container w3-content" style={{ maxWidth: '1200px', marginTop: '80px' }}>
        <div className="w3-row-padding">
          <div className="w3-col m6">
            <div className="w3-card w3-round w3-white">
              <div className="w3-container w3-padding-16 w3-theme-d2">
                <h3><i className="fa fa-group"></i> Mis grupos</h3>
              </div>

              <ul className="w3-ul">
                {misGrupos.map((grupo) => (
                  <li key={grupo.id} className="w3-padding-16">
                    <img
                      src={grupo.imagen}
                      className="w3-left w3-circle w3-margin-right"
                      style={{ width: '50px' }}
                      alt={grupo.nombre}
                    />
                    <span className="w3-large">{grupo.nombre}</span>
                    <br />
                    <span className="w3-opacity">
                      {grupo.miembros} · {grupo.novedades}
                    </span>
                    <button className="w3-button w3-small w3-theme-d2 w3-right w3-round">
                      Ver grupo
                    </button>
                  </li>
                ))}
              </ul>

              <div className="w3-container w3-padding-16">
                <button className="w3-button w3-block w3-theme-l1">
                  <i className="fa fa-plus"></i> Crear nuevo grupo
                </button>
              </div>
            </div>
          </div>

          <div className="w3-col m6">
            <div className="w3-card w3-round w3-white">
              <div className="w3-container w3-padding-16 w3-theme-d1">
                <h3><i className="fa fa-star"></i> Grupos sugeridos</h3>
              </div>

              <ul className="w3-ul">
                {gruposFiltrados.map((grupo) => (
                  <li key={grupo.id} className="w3-padding-16">
                    <img
                      src={grupo.imagen}
                      className="w3-left w3-circle w3-margin-right"
                      style={{ width: '50px', height: '50px', objectFit: 'cover' }}
                      alt={grupo.nombre}
                    />
                    <span className="w3-large">{grupo.nombre}</span>
                    <br />
                    <span className="w3-opacity">{grupo.miembros}</span>
                    <button
                      className={`w3-button w3-small w3-right w3-round ${
                        grupo.unido ? 'w3-gray' : 'w3-green'
                      }`}
                      onClick={() => toggleUnirse(grupo.id)}
                    >
                      <i className={`fa ${grupo.unido ? 'fa-check' : 'fa-plus'}`}></i>{' '}
                      {grupo.unido ? 'Unido' : 'Unirse'}
                    </button>
                  </li>
                ))}

                {gruposFiltrados.length === 0 && (
                  <li className="w3-padding-16">
                    <span className="w3-opacity">No se encontraron grupos.</span>
                  </li>
                )}
              </ul>
            </div>

            <br />

            <div className="w3-card w3-round w3-white">
              <div className="w3-container w3-padding-16">
                <h4>Buscar grupos</h4>
                <input
                  className="w3-input w3-border w3-round"
                  type="text"
                  placeholder="Nombre del grupo..."
                  value={busqueda}
                  onChange={(e) => setBusqueda(e.target.value)}
                />
                <button className="w3-button w3-theme-d2 w3-margin-top w3-round">
                  <i className="fa fa-search"></i> Buscar
                </button>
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

export default Grupos