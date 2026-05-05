import SectionTitle from '../components/SectionTitle'
import '../styles/pages/About.css'

export default function About() {
  return (
    <section className="about">
      <div className="container">
        <SectionTitle title="About Me" subtitle="Get to know me better" />
        
        <div className="about-content">
          <div className="about-text">
            <p>
             Hello! I am a B.Tech CSE student at KL University (PBL Batch) passionate about building practical and impactful tech solutions. I have hands-on experience in front-end development using React, JavaScript, HTML, and CSS, along with a strong foundation in Java and object-oriented programming. I am also actively improving my problem-solving skills through Data Structures and Algorithms.
            </p>
            
            <p>
              I qualified for the internal round of Smart India Hackathon 2025 as a team leader and participated in the IIT Madras Visa Hackathon.I have completed certifications in Java (CodeChef) and Front-End Development (freeCodeCamp).
 Currently, I am focused on advancing my React skills, strengthening backend fundamentals, and exploring full-stack development and AI .I am developing a growing interest in AI and intelligent systems and exploring how they can be applied to real-world problems.
            </p>

            <p>
              Beyond coding, I'm passionate about continuous learning, collaborating with 
              other developers, and contributing to open-source projects. I love attending 
              hackathons, exploring new technologies, and solving challenging problems.
            </p>

            <div className="about-stats">
              
              <div className="stat">
                <h3>1st</h3>
                <p>Years in Tech</p>
              </div>
              <div className="stat">
                <h3>100%</h3>
                <p>Dedication</p>
              </div>
            </div>
          </div>

          <div className="about-journey">
            <h3>My Journey</h3>
            <div className="timeline">
              <div className="timeline-item">
                <div className="timeline-marker"></div>
                <div className="timeline-content">
                  <h4>High School</h4>
                  <p>Think to become an computer science engineer</p>
                </div>
              </div>

              <div className="timeline-item">
                <div className="timeline-marker"></div>
                <div className="timeline-content">
                  <h4>College First Year</h4>
                  <p>Deep dived into web development, learned React and learning HTML, CSS, and JavaScript basics </p>
                </div>
              </div>

              <div className="timeline-item">
                <div className="timeline-marker"></div>
                <div className="timeline-content">
                  <h4>Present</h4>
                  <p>Building real-world projects, exploring full-stack development</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
