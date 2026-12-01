
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Employee from "./pages/Employee";
import Admin from "./pages/Admin";
import "./App.css";

function LandingPage()  {
  return (
    <div className="website">
      <header className="navbar">
        <div className="logo">MOTOBOND<span> INDUSTRIES</span></div>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#products">Products</a>
          <a href="#industries">Industries</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="portal-buttons">
          <a href="/employee" className="employee-btn">Employee Portal</a>
          <a href="/admin" className="admin-btn">Admin Portal</a>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="eyebrow">PRECISION • QUALITY • RELIABILITY</p>
            <h1>Engineering Materials.<br />Building Industries.</h1>
            <p>
              Your trusted partner for quality metal products,
              precision processing and dependable industrial solutions.
            </p>
            <a href="#contact" className="primary-btn">Contact Our Team</a>
          </div>
        </section>

        <section className="section about" id="about">
          <p className="eyebrow">WHO WE ARE</p>
          <h2>About Motobond Industries</h2>
          <p>
            Motobond Industries is focused on delivering reliable
            industrial material solutions with an emphasis on quality,
            precision and customer satisfaction.
          </p>
        </section>

        <section className="section products" id="products">
          <p className="eyebrow">WHAT WE OFFER</p>
          <h2>Our Products</h2>
          <div className="info-grid">
            <article className="info-card">
              <h3>Metal Sheets</h3>
              <p>Quality sheet materials for industrial applications.</p>
            </article>
            <article className="info-card">
              <h3>Steel Coils</h3>
              <p>Industrial coil materials for manufacturing needs.</p>
            </article>
            <article className="info-card">
              <h3>Precision Cutting</h3>
              <p>Material cutting based on customer requirements.</p>
            </article>
          </div>
        </section>

        <section className="section industries" id="industries">
          <p className="eyebrow">OUR APPLICATIONS</p>
          <h2>Industries We Serve</h2>
          <div className="industry-list">
            <span>Automotive</span>
            <span>Manufacturing</span>
            <span>Engineering</span>
            <span>Industrial Fabrication</span>
          </div>
        </section>

        <section className="section contact" id="contact">
          <p className="eyebrow">GET IN TOUCH</p>
          <h2>Let's Work Together</h2>
          <p>Contact our team for product enquiries and business discussions.</p>
          <a href="mailto:info@motobondindustries.com" className="primary-btn">
            Send an Enquiry
          </a>
        </section>
      </main>

      <footer>
        <p>© {new Date().getFullYear()} Motobond Industries. All rights reserved.</p>
      </footer>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/employee" element={<Employee />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
