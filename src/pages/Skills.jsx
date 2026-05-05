import SectionTitle from '../components/SectionTitle'
import '../styles/pages/Skills.css'

export default function Skills() {
  const skillCategories = [
    {
      category: 'Frontend',
      skills: ['React', 'JavaScript', 'HTML & CSS', 'Responsive Design', 'Tailwind CSS', 'Vue.js']
    },
    
    {
      category: 'Tools & Platforms',
      skills: ['Git & GitHub', 'VS Code', 'Figma', 'Netlify', 'Vercel', 'Docker']
    },
    {
      category: 'Soft Skills',
      skills: ['Problem Solving', 'Team Collaboration', 'Communication', 'Project Management', 'Debugging', 'Continuous Learning']
    }
  ]

  return (
    <section className="skills">
      <div className="container">
        <SectionTitle title="Skills & Expertise" subtitle="Technologies and tools I work with" />
        
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category">
              <h3 className="category-title">{category.category}</h3>
              <div className="skills-list">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="skill-item">
                    <span className="skill-dot"></span>
                    <span className="skill-name">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="skills-additional">
          <h3>Other Competencies</h3>
          <div className="competencies">
            <div className="competency-box">
              <h4>📚 Learning</h4>
              <p>Currently exploring Advanced React patterns, TypeScript, and System Design</p>
            </div>
            <div className="competency-box">
              <h4>🎯 Focus Areas</h4>
              <p>Performance optimization, Accessibility, and User Experience</p>
            </div>
            <div className="competency-box">
              <h4>🌱 Growth Mindset</h4>
              <p>Always eager to learn new technologies and best practices</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
