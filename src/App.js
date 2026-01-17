import './App.css';

function App() {
  return (
    <div className="container">
      <div className="card">
        {/* Name and Role */}
        <h1>Garima Rathore</h1>
        <h3>Full Stack Web Developer (Intern)</h3>

        {/* About Me */}
        <h2>About Me</h2>
        <p>
          I’m a curious mind with a growing passion for building things on the web.
          As a beginner full stack developer, I enjoy experimenting with code,
          learning how ideas turn into real applications, and improving with every project.
          I believe in learning by doing, staying consistent, and evolving one step at a time
          into a skilled and confident developer.
        </p>

        {/* Skills */}
        <h2>Skills</h2>
        <ul>
          <li>HTML / CSS / JavaScript</li>
          <li>React.js</li>
          <li>Node.js (learning)</li>
          <li>MongoDB / MySQL (optional)</li>
          <li>Git & GitHub</li>
        </ul>

        {/* Projects */}
        <h2>Projects</h2>
        <ul>
          <li>Face Recognition Attendance System (Python, OpenCV, face_recognition)</li>
          <li>Text-to-Image Generator (Python, AI APIs)</li>
          <li>Personal Blog Platform (React.js, Node.js, MongoDB)</li>
          <li>Study Buddy Web App (HTML, CSS, JavaScript)</li>
          <li>Weather Dashboard (React.js, OpenWeather API)</li>
        </ul>
          <h2>Contact</h2>
<p>Email: garimarathore@example.com</p>
<p>
  LinkedIn:{" "}
  <a href="https://www.linkedin.com/in/garima-rathore-78077425b" target="_blank" rel="noreferrer">
    https://www.linkedin.com/in/garima-rathore-78077425b
  </a>
</p>
<p>
  GitHub:{" "}
  <a href="https://github.com/garimar005" target="_blank" rel="noreferrer">
    https://github.com/garimar005
  </a>
</p>
      </div>
    </div>
  );
}

export default App;
