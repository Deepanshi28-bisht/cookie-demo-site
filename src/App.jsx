import { Routes, Route, Link } from "react-router-dom";
import "./style.css";
function Home() {
  return (
    <div className="container">
      <h1>Welcome to CookieYes Demo</h1>
      <p>This is a demo website for testing cookie consent.</p>
      <Link to="/about" className="btn">Learn More</Link>
    </div>
  );
}

function About() {
  return (
    <div className="container">
      <h1>About Us</h1>
      <p>We are using this website to test CookieYes integration.</p>
    </div>
  );
}

function Contact() {
  return (
    <div className="container">
      <h1>Contact Us</h1>
      <p>Contact our demo team.</p>

      <form>
        <input type="text" placeholder="Your Name" />
        <input type="email" placeholder="Your Email" />
        <textarea placeholder="Your Message" />
        <button type="button">Submit</button>
      </form>
    </div>
  );
}

export default function App() {
  return (
    <>
      <header>
        <h2>CookieYes Demo</h2>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <footer>
        <p>© 2026 CookieYes Demo Website</p>
      </footer>
    </>
  );
}