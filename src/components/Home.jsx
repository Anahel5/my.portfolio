import React from 'react';

export default function Home() {
  const handleImageError = (e) => {
    e.target.style.display = 'none';
    const container = document.querySelector('.profile-image-container');
    if (container) {
      container.innerHTML = `
        <div class="profile-placeholder">
          <span>AB</span>
        </div>
      `;
    }
  };

  return (
    <section id="home" className="section">
      <div className="home-container">
        <div className="profile-image-container">
          <img 
            src="./images/proheadshot.jpg" 
            alt="Anahel Bour" 
            className="profile-image"
            onError={handleImageError}
          />
        </div>
        
        <div className="home-content">
          <h2>About Me</h2>
          <div className="about-card">
            <h3 className="about-heading">Hi, I'm Anahel 👋</h3>
            <p className="professional-title">Cybersecurity &amp; IT Specialist</p>
            <p className="profile-location">Tampa, Florida</p>
            
            <p className="about-text">
              I support <strong>enterprise IT and security</strong> at Kramer America LLC (Smartliner USA),
              where I led a <strong>Google Workspace to Microsoft 365 migration for 50+ users</strong>.
              My work spans <strong>Entra ID governance</strong>, <strong>phishing and OAuth incident response</strong>,
              endpoint protection with <strong>Bitdefender EDR</strong>, and <strong>UniFi network security</strong>.
            </p>
            <p className="about-text">
              I also plan resilient infrastructure, including a <strong>50,000+ sq. ft. warehouse network</strong>,
              and manage email security, disaster recovery, and access across <strong>40+ SaaS platforms</strong>.
              I bring that security perspective to software development through <a href="#projects">AskPolaris: Solution Hub</a>,
              a team senior design project sponsored by the U.S. Space Force and built with React, TypeScript, Python, Flask, and Azure.
            </p>
            <p className="about-text">
              I hold <strong>CompTIA Security+</strong> and am completing my <strong>B.S. in Computer Science at UCF</strong>,
              with graduation expected in <strong>December 2026</strong>. My interests connect identity and access management,
              incident response, secure systems, and practical AI-assisted IT support.
            </p>

            <div className="resume-actions">
              <a
                href="/Anahel_Bour_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View Anahel Bour's resume (opens in a new tab)"
                className="github-button resume-view-button"
              >
                View Resume
              </a>
              <a
                href="/Anahel_Bour_Resume.pdf"
                download="Anahel_Bour_Resume.pdf"
                className="github-button"
              >
                Download Resume
              </a>
            </div>

            <div className="tags-center mt-4">
              <span className="tech-tag">Identity Management</span>
              <span className="tech-tag">Network Security</span>
              <span className="tech-tag">Cloud Migration</span>
              <span className="tech-tag">Incident Response</span>
              <span className="tech-tag">Secure Software Development</span>
              <span className="tech-tag">Azure &amp; AI</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
