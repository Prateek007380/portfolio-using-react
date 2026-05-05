import { useState } from 'react'
import SectionTitle from '../components/SectionTitle'
import ProjectCard from '../components/ProjectCard'
import '../styles/pages/Projects.css'

export default function Projects() {
  const [filter, setFilter] = useState('all')

  const projects = [

    {
      id: 1,
      title: 'Task Management App',
      description: 'A collaborative task management application with real-time updates, user authentication, and team features. Deployed on Vercel.',
      technologies: ['React', 'Firebase', 'Tailwind CSS' ],
      category: 'frontend',
      github: 'https://github.com',
  
    },
    {
      id: 2,
      title: 'Employee Management System',
      description: 'A comprehensive dashboard for managing employee information and tasks. Provides analytics, scheduling, and performance metrics integration.',
      technologies: ['Html & CSS', 'JavaScript'],
      category: 'fullstack',
      github: 'https://github.com/Prateek007380/react-emp-app-2500032264',
    },
    {
      id: 3,
      title: 'Mentor Connect',
      description: 'A platform connecting mentors and mentees in the tech industry. Features include profile creation, messaging, and session scheduling.',
      technologies: ['Html & CSS'],
      category: 'frontend',
      github: 'https://github.com/Prateek007380/Web-Project',
     
    },
    {
      id: 4,
      title: 'Academic Course Planning System',
      description: 'A system for planning and managing academic courses and schedules.',
      technologies: ['React','html & css','javaScript'],
      category: 'fullstack',
      github: 'https://github.com/Prateek007380/y25-react-sdp-app',
    
    },
    {
      id: 5,
      title: 'Portfolio Website',
      description: 'This very portfolio website! Built with React, featuring smooth navigation, responsive design, and modern UI/UX practices.',
      technologies: ['React', 'CSS3', 'Vite', 'Responsive Design'],
      category: 'frontend',
      github: 'https://github.com',
     
    },

     {
      id: 6,
      title: 'Birthday Website',
      description: 'A fun and interactive website for celebrating birthdays with custom messages and animations.',
      technologies: ['React', 'Html', 'Css', 'Responsive Design'],
      category: 'frontend',
      github: 'https://github.com/Prateek007380/birthday-repo',
     
    }
    
  ]

  const categories = [
    { id: 'all', label: 'All Projects' },
   
  ]

  const filteredProjects = filter === 'all' ? projects : projects.filter(p => p.category === filter)

  return (
    <section className="projects">
      <div className="container">
        <SectionTitle title="My Projects" subtitle="Recent work and side projects" />

        <div className="filter-buttons">
          {categories.map(cat => (
            <button
              key={cat.id}
              className={`filter-btn ${filter === cat.id ? 'active' : ''}`}
              onClick={() => setFilter(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="no-projects">
            <p>No projects found in this category.</p>
          </div>
        )}
      </div>
    </section>
  )
}
