import React from 'react'
import Menubar from './Menubar.jsx'
    
const Header = () => {
  return (
    <div>
       <div className="header">
                  <Menubar />
                  <div className="header-content">
                      <h1 className='lg-heading text-light main-heading'>travel the world</h1>
                      <p className='text-light'>travel the world, experience the greateness, it's the best gift given by nature</p>
                      <a href="#" className='btn btn-primary text-red md-heading'>Explore Places</a>
                  </div>
              </div>
    </div>
  )
}

export default Header
