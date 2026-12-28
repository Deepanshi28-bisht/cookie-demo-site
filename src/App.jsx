import { Routes, Route, Link } from "react-router-dom";
import "./style.css";
function Home() {
  return (
    <div className="container">
      <h1>Welcome to CookieYes Demo</h1>
      <p>This is a demo website for testing cookie consent.</p>
      <Link to="/about" className="btn">Learn More</Link>

      <h2 style={{ marginTop: "40px" }}>Demo Video</h2>
      <p>This YouTube embed sets third-party cookies, so CookieYes can detect and block it.</p>
      <div style={{ position: "relative", paddingBottom: "56.25%", height: 0, maxWidth: "720px" }}>
        <iframe
          src="https://www.youtube.com/embed/aqz-KE-bpKQ"
          title="Demo video"
          style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: 0 }}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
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
        <p className="footer-links">
          {/* Plain <a>: cookie-policy.html is a file in public/, not a React route */}
          <a href="/cookie-policy.html">Cookie Policy</a>
          {/* banner.js reopens the consent choices for any data-cky-revisit element */}
          <button type="button" data-cky-revisit>Cookie settings</button>
        </p>
      </footer>
    </>
  );
}