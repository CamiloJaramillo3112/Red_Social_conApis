import Navbar from '../components/layout/Navbar'
import LeftSidebar from '../components/layout/LeftSidebar'
import Feed from '../components/layout/Feed'
import RightSidebar from '../components/layout/RightSidebar'
import Footer from '../components/layout/Footer'

function Home() {
  return (
    <div className="w3-theme-l5">
      <Navbar />

      <div className="w3-container w3-content" style={{ maxWidth: '1400px', marginTop: '80px' }}>
        <div className="w3-row">
          <div className="w3-col m3">
            <LeftSidebar />
          </div>

          <div className="w3-col m7">
            <Feed />
          </div>

          <div className="w3-col m2">
            <RightSidebar />
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default Home