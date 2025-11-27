import React from 'react'

const Hero = () => {
  return (
    <div className='hero'>
      <div className="image">
        <img src="/1682526006021.jpg" alt="image" />
      </div>
      <div className="details">
        <h1>MUDAVATH <span className='hhh'>THARUN</span></h1>
        <h6>                   MERN Stack || JAVA DSA</h6>
        <div className="para">
            <p>Passionate and dedicated software developer with expertise in building dynamic and responsive web applications using the <i>MERN stack</i> (MongoDB, Express.js, React.js, Node.js). Proficient in Java for object-oriented programming and experienced in implementing complex algorithms and data structures to optimize software performance. Strong problem-solving skills demonstrated through solving challenging DSA problems.</p>
        </div>
        <div className="cv">
           <a href="../public/resume.pdf" download>
             <button>Download CV</button>
           </a>
       </div>
      </div>
    </div>
  )
}

export default Hero
