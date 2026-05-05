import { useState } from 'react'
import Navigation from './components/Navigation'
import Home from './pages/Home'
import About from './pages/About'
import Skills from './pages/Skills'
import Projects from './pages/Projects'
import Contact from './pages/Contact'
import './styles/App.css'

export default function App() {
  const [activeSection, setActiveSection] = useState('home')

  const sections = {
    home: <Home setActiveSection={setActiveSection} />,
    about: <About />,
    skills: <Skills />,
    projects: <Projects />,
    contact: <Contact />
  }

  return (
    <div className="app">
      <Navigation activeSection={activeSection} setActiveSection={setActiveSection} />
      <main className="main-content">
        {sections[activeSection]}
      </main>
      <footer className="footer">
        <p>&copy; 2026 Prateek Lohiya. All rights reserved.</p>
      </footer>
    </div>
  )
}
