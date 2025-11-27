import './App.css'
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import Home from './components/Home';
import Hero from './components/Hero';         // your "About" component
import Works from './components/Works';       // your "Projects" component
import Message from './components/Message';


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/about" element={<Hero />} />
        <Route path="/projects" element={<Works />} />
        <Route path="/contact" element={<Message />} />
     </Routes>
    </Router>
  )
}

export default App
