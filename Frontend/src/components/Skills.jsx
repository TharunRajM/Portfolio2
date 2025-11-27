import React from 'react'

const Skills = () => {
  return (
    <div className='skillsAndEdu'>
      <div className="education">
        <h2>EDUCATION</h2>
        <ul>
           <li>
             <strong>B.Tech</strong> <br />–  NIT Arunachal Pradesh <br /> ECE <br /> 7.75cgpa
           </li>
            <li>
            <strong>INTERMEDIATE</strong> <br />– TTWURJC <br />MPC <br /> 85%
            </li>
            <li>
            <strong>SCHOOL</strong> <br />– ZPHS DVK (Zilla parishat High School Devarakonda) <br />95%
            </li>
        </ul>
      </div>
      <div className="skills">
            <h2>SKILLS</h2>
            <ul>
           <li>
             <strong>Web Development</strong> <br />– MERN Stack (React.js Node.js Express.js MongoDB)
           </li>
            <li>
            <strong>Programming</strong> <br />– Java and DSA
            </li>
            <li>
            <strong>ELECTRONICS</strong>
            </li>
        </ul>
      </div>
    </div>
  )
}

export default Skills
