import React from 'react'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="social-media-links">
          <a href="https://www.facebook.com/profile.php?id=61558264845590" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-facebook fa-4x text-light"></i>
          </a>
          <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-twitter fa-4x text-light"></i>
          </a>
          <a href="https://www.instagram.com/emansohail48/" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-instagram fa-4x text-light"></i>
          </a>
        </div>
        <p>World Travel &copy; 2020, All Rights Reserved</p>
      </div>
    </footer>
  )
}

export default Footer
