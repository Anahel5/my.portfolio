const skillGroups = [
  {
    title: 'Security',
    skills: ['Bitdefender EDR', 'Entra ID / MFA / SSO', 'OAuth 2.0 / OIDC', 'PKCE', 'RBAC / IAM', 'SPF / DKIM / DMARC', 'EOP Anti-Phishing', 'Incident Response', 'NIST Framework'],
  },
  {
    title: 'Cloud & SaaS',
    skills: ['Microsoft 365 Administration', 'Entra ID (Azure AD)', 'Exchange Online', 'Google Workspace', 'RBAC / IAM', 'Sellercloud', 'Amazon Seller / Vendor', 'Shopify', 'ShipStation'],
  },
  {
    title: 'Tools & Testing',
    skills: ['Git / GitHub', 'Docker', 'pytest', 'Playwright', 'Linux CLI', 'SIEM Tools', 'DNS: GoDaddy, Netlify, NS1'],
  },
  {
    title: 'Infrastructure',
    skills: ['UniFi UDM Pro', 'UniFi U6 Mesh', 'VLAN Segmentation', 'Firewall Configuration', 'Synology NAS', 'Snipe-IT', 'Warehouse Cabling / AP Deployment'],
  },
  {
    title: 'Development',
    skills: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'HTML / CSS', 'Java', 'C', 'React', 'Flask', 'Vite', 'SQLAlchemy', 'REST APIs'],
  },
  {
    title: 'Azure & AI',
    skills: ['Azure OpenAI', 'Azure AI Search', 'Azure SQL', 'Azure Blob Storage', 'Azure Queue Storage', 'Azure Document Intelligence', 'LangChain', 'Retrieval-Augmented Generation (RAG)'],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <h2 id="skills-heading">Technologies &amp; Skills</h2>
      <div className="skills-grid">
        {skillGroups.map(({ title, skills }) => (
          <article className="skill-card" key={title}>
            <h3>{title}</h3>
            <ul className="skill-list">
              {skills.map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
