import React from "react";
import { FaFacebookF, FaGithub, FaTwitter, FaLinkedin, FaWhatsapp } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-dark text-white pt-4 pb-2 mt-5">
      <div className="container text-center">
        {/* Site Title */}
        <h4 className="fw-bold mb-2" style={{ color: "#00d1ff" }}>
          NEWS PORTAL
        </h4>

        {/* Description about Indian News */}
        <p className="mb-4 px-3" style={{ maxWidth: "700px", margin: "0 auto", fontSize: "15px", color: "#ccc" }}>
          Stay updated with the latest headlines from across India. From politics, business, sports, and technology to entertainment and health – our platform brings you accurate and timely news that matters to the Indian audience. Trusted. Reliable. Real-time.
        </p>

        {/* ✅ About Developer Section */}
        <h5 className="fw-semibold mb-2 text-warning">About Developer</h5>
        <p className="mb-3 px-3" style={{ maxWidth: "700px", margin: "0 auto", fontSize: "15px", color: "#ddd" }}>
          Hi, I'm <strong>Kamal Prajapati</strong>, a passionate MERN Stack Developer dedicated to building responsive, user-friendly, and real-time web applications. I love creating digital solutions that solve real-world problems. From frontend interfaces to backend architecture, I strive for clean code and great user experience.
        </p>
        <p className="mb-2">
          Contact: <a href="mailto:kamalprajapati.dev@gmail.com" className="text-info">kamalprajapati.dev@gmail.com</a>
        </p>

        {/* Social Media Icons */}
        <div className="d-flex justify-content-center gap-4 mb-3 fs-5">
          <a href="https://facebook.com" className="text-white" target="_blank" rel="noopener noreferrer">
            <FaFacebookF />
          </a>
          <a href="https://github.com" className="text-white" target="_blank" rel="noopener noreferrer">
            <FaGithub />
          </a>
          <a href="https://twitter.com" className="text-white" target="_blank" rel="noopener noreferrer">
            <FaTwitter />
          </a>
          <a href="https://linkedin.com" className="text-white" target="_blank" rel="noopener noreferrer">
            <FaLinkedin />
          </a>
          <a href="https://wa.me/91XXXXXXXXXX" className="text-white" target="_blank" rel="noopener noreferrer">
            <FaWhatsapp />
          </a>
        </div>

        {/* Footer Note */}
        <p className="small mb-0">&copy; {new Date().getFullYear()} News Portal. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
