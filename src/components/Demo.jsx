import './Demo.css';
function Demo() {
  return (
    <div>
      {/* Header */}
      <header className="header">
        <h1>My School</h1>
        <nav>
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Courses</a>
          <a href="#">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <h2>Welcome to Our School</h2>
        <p>We provide quality education for your bright future</p>
        <button>Learn More</button>
      </section>

      {/* About Section */}
      <section className="about">
        <h2>About Us</h2>
        <p>
          Our school focuses on academic excellence and overall development of students.
        </p>
      </section>

      {/* Courses Section */}
      <section className="courses">
        <h2>Our Courses</h2>
        <div className="course-box">Science</div>
        <div className="course-box">Commerce</div>
        <div className="course-box">Arts</div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 My School | All Rights Reserved</p>
      </footer>
    </div>
  );
}

export default Demo;