import React from 'react'
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <div className='navbar'>
      <div className="logo">
        <h1>THARUNRAJ</h1>
      </div>
      <div className="navbar_section">
        <Link to="/about">About</Link>
        <a href="../public/resume.pdf" download>Resume</a>
        <Link to="/projects">Projects</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </div>
  )
}

export default Navbar
