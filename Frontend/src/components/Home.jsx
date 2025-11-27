import React from 'react'

import Navbar from './Navbar.jsx'
import Hero from './Hero.jsx'
import Skills from './Skills.jsx'
import Works from './Works.jsx'
import Message from './Message.jsx'


function Home() {
  return (
    <div>
        <Navbar/>
        <Hero/>
        <Skills/>
        <Works/>
        <Message/>
    </div>
  )
}

export default Home
