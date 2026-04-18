function Feed() {
  return (
    <>
      <div className="w3-row-padding">
        <div className="w3-col m12">
          <div className="w3-card w3-round w3-white">
            <div className="w3-container w3-padding">
              <h6 className="w3-opacity">Plantilla social adaptada a React</h6>
              <p className="w3-border w3-padding">Estado: Trabajando en mi red social</p>
              <button type="button" className="w3-button w3-theme">
                <i className="fa fa-pencil"></i> Publicar
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="w3-container w3-card w3-white w3-round w3-margin">
        <br />
        <img
          src="https://www.w3schools.com/w3images/avatar2.png"
          alt="Avatar"
          className="w3-left w3-circle w3-margin-right"
          style={{ width: '60px' }}
        />
        <span className="w3-right w3-opacity">1 min</span>
        <h4>John Doe</h4>
        <br />
        <hr className="w3-clear" />
        <p>
          Esta es una publicación de ejemplo para el inicio de la red social.
        </p>
        <div className="w3-row-padding" style={{ margin: '0 -16px' }}>
          <div className="w3-half">
            <img
              src="https://www.w3schools.com/w3images/lights.jpg"
              style={{ width: '100%' }}
              alt="Northern Lights"
              className="w3-margin-bottom"
            />
          </div>
          <div className="w3-half">
            <img
              src="https://www.w3schools.com/w3images/nature.jpg"
              style={{ width: '100%' }}
              alt="Nature"
              className="w3-margin-bottom"
            />
          </div>
        </div>
        <button type="button" className="w3-button w3-theme-d1 w3-margin-bottom">
          <i className="fa fa-thumbs-up"></i> Like
        </button>{' '}
        <button type="button" className="w3-button w3-theme-d2 w3-margin-bottom">
          <i className="fa fa-comment"></i> Comment
        </button>
      </div>

      <div className="w3-container w3-card w3-white w3-round w3-margin">
        <br />
        <img
          src="https://www.w3schools.com/w3images/avatar5.png"
          alt="Avatar"
          className="w3-left w3-circle w3-margin-right"
          style={{ width: '60px' }}
        />
        <span className="w3-right w3-opacity">16 min</span>
        <h4>Jane Doe</h4>
        <br />
        <hr className="w3-clear" />
        <p>Otra publicación de ejemplo dentro del feed principal.</p>
        <button type="button" className="w3-button w3-theme-d1 w3-margin-bottom">
          <i className="fa fa-thumbs-up"></i> Like
        </button>{' '}
        <button type="button" className="w3-button w3-theme-d2 w3-margin-bottom">
          <i className="fa fa-comment"></i> Comment
        </button>
      </div>

      <div className="w3-container w3-card w3-white w3-round w3-margin">
        <br />
        <img
          src="https://www.w3schools.com/w3images/avatar6.png"
          alt="Avatar"
          className="w3-left w3-circle w3-margin-right"
          style={{ width: '60px' }}
        />
        <span className="w3-right w3-opacity">32 min</span>
        <h4>Angie Jane</h4>
        <br />
        <hr className="w3-clear" />
        <p>¿Ya viste esto?</p>
        <img
          src="https://www.w3schools.com/w3images/nature.jpg"
          style={{ width: '100%' }}
          className="w3-margin-bottom"
          alt="nature"
        />
        <p>Contenido de ejemplo para completar la plantilla principal.</p>
        <button type="button" className="w3-button w3-theme-d1 w3-margin-bottom">
          <i className="fa fa-thumbs-up"></i> Like
        </button>{' '}
        <button type="button" className="w3-button w3-theme-d2 w3-margin-bottom">
          <i className="fa fa-comment"></i> Comment
        </button>
      </div>
    </>
  )
}

export default Feed