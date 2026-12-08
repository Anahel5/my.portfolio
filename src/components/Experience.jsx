import React from 'react';

export default function Experience({ id }) {
  const experiences = [
    {
      title: "Cybersecurity and IT Specialist",
      company: "Kramer America LLC (Smartliner USA)",
      companyUrl: "https://www.smartliner-usa.com/",
      location: "Apopka, FL",
      duration: "09/2025 – Present",
      type: "Part-time",
      responsibilities: [
        "Orchestrated company-wide Google Workspace to Microsoft 365 migration for 50+ users, managing 1TB+ of R&D data and configuring Microsoft Entra ID (Azure AD) with multi-factor authentication (MFA).",
        "Investigated targeted executive spoofing and malicious OAuth lures through Entra ID sign-in logs; hardened Exchange Online anti-phishing rules and restricted user OAuth consent.",
        "Managed DNS records (SPF, DKIM, DMARC) across multiple providers to block domain spoofing and ensure email deliverability.",
        "Deployed Bitdefender EDR across endpoints and configured UniFi UDM Pro firewalls with VLAN network segmentation and security policies.",
        "Led IT infrastructure planning for a new 50,000+ sq. ft. warehouse, reviewing blueprints and coordinating cabling vendors for fiber/Cat6 runs and UniFi U6 Mesh access points.",
        "Administered role-based permissions, API access, and billing across 40+ platforms, including Sellercloud, Amazon, Shopify, and ShipStation; audited seats to cut unused SaaS spend.",
        "Engineered multi-layer disaster recovery backups using Microsoft 365 and Synology Active Backup; implemented Snipe-IT asset lifecycle tracking and standardized onboarding, offboarding, and system restoration playbooks.",
        "Troubleshot catalog synchronization between Sellercloud and an internal PIM application, and executed Windows hardware migrations and corporate mobile/eSIM deployments."
      ],
      technologies: ["Microsoft 365", "Entra ID", "Exchange Online", "Bitdefender EDR", "UniFi UDM Pro", "VLANs", "Synology", "Snipe-IT", "DNS Security", "Sellercloud"]
    },
    {
      title: "Additional Professional Experience",
      company: "Bolay, SoHo Juice Co., SoFresh & Hungry Howie’s",
      duration: "05/2023 – 09/2025",
      type: "Service & Hospitality",
      responsibilities: [
        "Delivered high-volume customer service and contributed to fast-paced team operations across service and hospitality roles before transitioning into IT."
      ]
    }
  ];

  return (
    <section id={id} className="section">
      <h2>Experience</h2>
      <div className="experience-container">
        {experiences.map((exp, index) => (
          <div key={index} className="experience-card">
            <div className="experience-header">
              <div className="experience-title-section">
                <h3 className="experience-title">{exp.title}</h3>
                <div className="company-info">
                  {exp.companyUrl ? (
                    <a href={exp.companyUrl} target="_blank" rel="noopener noreferrer" className="company-name-link">
                      <span className="company-name">{exp.company}</span>
                    </a>
                  ) : (
                    <span className="company-name">{exp.company}</span>
                  )}
                  {exp.location && <span className="location">{exp.location}</span>}
                </div>
              </div>
              <div className="experience-meta">
                <span className="duration">{exp.duration}</span>
                <span className="job-type">{exp.type}</span>
              </div>
            </div>
            
            <div className="responsibilities">
              <h4>Key Accomplishments:</h4>
              <ul className="responsibilities-list">
                {exp.responsibilities.map((responsibility, idx) => (
                  <li key={idx}>{responsibility}</li>
                ))}
              </ul>
            </div>
            
            {exp.technologies && (
              <div className="technologies-used">
                <h4>Technologies & Tools:</h4>
                <div className="tech-tags">
                  {exp.technologies.map((tech, idx) => (
                    <span key={idx} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
