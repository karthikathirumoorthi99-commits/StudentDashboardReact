import './App.css'

function App() {
return (
<div className="container">
<h1>Student Dashboard</h1>
<p className="welcome">Welcome to My Dashboard!</p>

  <div className="cards">
    <div className="card">
      <h2>👩‍🎓 Student Name</h2>
      <p>Karthika</p>
    </div>

    <div className="card">
      <h2>🏫 Department</h2>
      <p>Electronics and Communication</p>
    </div>

    <div className="card">
      <h2>📚 Course</h2>
      <p>React Development</p>
    </div>
  </div>
</div>

)
}

export default App