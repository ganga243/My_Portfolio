import './App.css'
import Navbar from "./Navbar";



function App() {
  return (
    <div>
      
      <Navbar/>

    <section id="home" className='hero'>
      <p>Hello I'm</p>
      <h2>Ganga p</h2>
      <h3>Python Full Stack Developer</h3>
      <p>
        I build websites using Python, Django, React and Javascript
        </p>
        </section>
      <section id='about' className="about">
        <h2>About Me</h2>

      <p>
        I am a Computer Science graduate and aspiring Python Full Stack Developer.
      </p>

      <p> 
        I enjoy learning new technologies and building web applications
      </p>
      </section>

      <section id='skills' className='skills'>
        <h2>My Skills</h2>

        <div className='skills-list'>
          <p>Python</p>
          <p>Django</p>
          <p>Django REST Framework(DRF)</p>
          <p>React</p>
          <p>HTML</p>
          <p>CSS</p>
          <p>TailWind Css</p>
          <p>JavaScript</p>
          <p>MySQL Database</p>
          <p>REST API</p>
          <p>SQLite</p>
      </div>
      </section>

    <section id="projects" className='projects'>
  <h2>My Projects</h2>

  <div className="project-list">

    <div className="project-card">
      <h3>Food Management</h3>
      <p>Django CRUD application for managing food items.</p>
      <p>Technology: Python, Django, SQLite</p>
    </div>

    <div className="project-card">
      <h3>MovieRulez</h3>
      <p>Movie management application for managing and tracking movies.</p>
      <p>Technology: Python, Django, Bootstrap</p>
    </div>

    <div className="project-card">
      <h3>StoryShelf</h3>
      <p>Library management application for adding, editing, deleting and searching books.</p>
      <p>Technology: Python, Django, HTML, CSS, SQLite</p>
    </div>

    <div className="project-card">
      <h3>Book API</h3>
      <p>REST API for managing books with user authentication.</p>
      <p>Technology: Python, Django REST Framework, SQLite, Simple JWT</p>
    </div>

  </div>
</section>
<section id="education" className='education'>
  <h2>Education</h2>

  <div className='education-card'>
    <h3>BSc Computer Science, Adoor</h3>
    <p>Kerala University</p>
    <p>2023-2026</p>
  </div>
</section>
     
       <section id='contact' className='contact'>
        <h2>Contact Me</h2>
      <p>Email: gangaprabhamurali123@gmail.com</p>
      <p>Location: Kerala, India</p>

      <p>GitHub: ganga243</p>
       </section>
</div>

)
}

export default App