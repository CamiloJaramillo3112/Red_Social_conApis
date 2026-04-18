import { useState } from 'react'

function LeftSidebar() {
  const [openSections, setOpenSections] = useState({
    demo1: false,
    demo2: false,
    demo3: false,
  })

  const [showAlert, setShowAlert] = useState(true)

  const toggleSection = (section) => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }))
  }

  return (
    <>
      <div className="w3-card w3-round w3-white">
        <div className="w3-container">
          <h4 className="w3-center">Mi Perfil</h4>
          <p className="w3-center">
            <img
              src="https://www.w3schools.com/w3images/avatar3.png"
              className="w3-circle"
              style={{ height: '106px', width: '106px' }}
              alt="Avatar"
            />
          </p>
          <hr />
          <p><i className="fa fa-pencil fa-fw w3-margin-right w3-text-theme"></i> Diseñador UI</p>
          <p><i className="fa fa-home fa-fw w3-margin-right w3-text-theme"></i> Bogotá, Colombia</p>
          <p><i className="fa fa-birthday-cake fa-fw w3-margin-right w3-text-theme"></i> 1 Abril 1988</p>
        </div>
      </div>

      <br />

      <div className="w3-card w3-round">
        <div className="w3-white">
          <button
            onClick={() => toggleSection('demo1')}
            className={`w3-button w3-block w3-theme-l1 w3-left-align ${openSections.demo1 ? 'w3-theme-d1' : ''}`}
          >
            <i className="fa fa-circle-o-notch fa-fw w3-margin-right"></i> Mis Grupos
          </button>
          <div className={`${openSections.demo1 ? 'w3-show' : 'w3-hide'} w3-container`}>
            <p>Grupo de diseño, programación y estudio.</p>
          </div>

          <button
            onClick={() => toggleSection('demo2')}
            className={`w3-button w3-block w3-theme-l1 w3-left-align ${openSections.demo2 ? 'w3-theme-d1' : ''}`}
          >
            <i className="fa fa-calendar-check-o fa-fw w3-margin-right"></i> Mis Eventos
          </button>
          <div className={`${openSections.demo2 ? 'w3-show' : 'w3-hide'} w3-container`}>
            <p>Reunión del equipo el viernes.</p>
          </div>

          <button
            onClick={() => toggleSection('demo3')}
            className={`w3-button w3-block w3-theme-l1 w3-left-align ${openSections.demo3 ? 'w3-theme-d1' : ''}`}
          >
            <i className="fa fa-users fa-fw w3-margin-right"></i> Mis Fotos
          </button>
          <div className={`${openSections.demo3 ? 'w3-show' : 'w3-hide'} w3-container`}>
            <div className="w3-row-padding">
              <br />
              <div className="w3-half">
                <img src="https://www.w3schools.com/w3images/lights.jpg" style={{ width: '100%' }} className="w3-margin-bottom" alt="foto" />
              </div>
              <div className="w3-half">
                <img src="https://www.w3schools.com/w3images/nature.jpg" style={{ width: '100%' }} className="w3-margin-bottom" alt="foto" />
              </div>
              <div className="w3-half">
                <img src="https://www.w3schools.com/w3images/mountains.jpg" style={{ width: '100%' }} className="w3-margin-bottom" alt="foto" />
              </div>
              <div className="w3-half">
                <img src="https://www.w3schools.com/w3images/forest.jpg" style={{ width: '100%' }} className="w3-margin-bottom" alt="foto" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <br />

      <div className="w3-card w3-round w3-white w3-hide-small">
        <div className="w3-container">
          <p>Intereses</p>
          <p>
            <span className="w3-tag w3-small w3-theme-d5">Noticias</span>{' '}
            <span className="w3-tag w3-small w3-theme-d4">React</span>{' '}
            <span className="w3-tag w3-small w3-theme-d3">Diseño</span>{' '}
            <span className="w3-tag w3-small w3-theme-d2">Juegos</span>{' '}
            <span className="w3-tag w3-small w3-theme-d1">Amigos</span>{' '}
            <span className="w3-tag w3-small w3-theme">Fotos</span>
          </p>
        </div>
      </div>

      <br />

      {showAlert && (
        <div className="w3-container w3-display-container w3-round w3-theme-l4 w3-border w3-theme-border w3-margin-bottom w3-hide-small">
          <button
            onClick={() => setShowAlert(false)}
            className="w3-button w3-theme-l3 w3-display-topright"
          >
            <i className="fa fa-remove"></i>
          </button>
          <p><strong>Hey!</strong></p>
          <p>Hay personas viendo tu perfil.</p>
        </div>
      )}
    </>
  )
}

export default LeftSidebar