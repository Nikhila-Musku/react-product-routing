import Header from './Header'
import Footer from './Footer'
import {Outlet} from 'react-router'

function RootLayout() {
  return (
    <div>
        {/* header */}
        <Header/>
        <div className="container" style={{minHeight:'90'}}>
        <Outlet/>
        </div>
        <Footer/>
    </div>
  )
}

export default RootLayout