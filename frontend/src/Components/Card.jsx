import "./card.css";

const companyAvatar = (name) =>
  `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&size=96&background=E0F2FE&color=0369A1&bold=true`;

const jobs = [
  {
    id: 1,
    jobTitle: "Senior Frontend Developer",
    employmentType: "Full-time",
    workMode: "Hybrid",
    posted: "5d ago",
    company: {
      name: "TechNova Solutions",
      logo: companyAvatar("TechNova Solutions")
    },
    location: "Bengaluru, Karnataka, India",
    salary: "₹18L – ₹24L / year",
    experience: "4-6 years",
    skills: ["React", "TypeScript", "Next.js", "Redux"],
    description: "Build scalable web applications and collaborate with cross-functional teams.",
    applicants: 87,
    easyApply: true,
    verified: true
  },
  {
    id: 2,
    jobTitle: "Backend Engineer",
    employmentType: "Full-time",
    workMode: "Remote",
    posted: "7d ago",
    company: {
      name: "CloudPeak Technologies",
      logo: companyAvatar("CloudPeak Technologies")
    },
    location: "Remote, India",
    salary: "₹15L – ₹22L / year",
    experience: "3-5 years",
    skills: ["Node.js", "Express", "MongoDB", "AWS"],
    description: "Develop and maintain backend APIs for cloud-native applications.",
    applicants: 132,
    easyApply: false,
    verified: true
  },
  {
    id: 3,
    jobTitle: "UI/UX Designer",
    employmentType: "Full-time",
    workMode: "On-site",
    posted: "2d ago",
    company: {
      name: "PixelCraft Studio",
      logo: companyAvatar("PixelCraft Studio")
    },
    location: "Hyderabad, Telangana, India",
    salary: "₹10L – ₹15L / year",
    experience: "2-4 years",
    skills: ["Figma", "Adobe XD", "Prototyping", "User Research"],
    description: "Design intuitive user experiences for web and mobile products.",
    applicants: 54,
    easyApply: true,
    verified: false
  },
  {
    id: 4,
    jobTitle: "DevOps Engineer",
    employmentType: "Full-time",
    workMode: "Hybrid",
    posted: "1d ago",
    company: {
      name: "InfraSync",
      logo: companyAvatar("InfraSync")
    },
    location: "Pune, Maharashtra, India",
    salary: "₹16L – ₹23L / year",
    experience: "3-6 years",
    skills: ["Docker", "Kubernetes", "Terraform", "Azure"],
    description: "Automate infrastructure and improve CI/CD pipelines.",
    applicants: 41,
    easyApply: true,
    verified: true
  },
  {
    id: 5,
    jobTitle: "Data Scientist",
    employmentType: "Full-time",
    workMode: "Remote",
    posted: "6d ago",
    company: {
      name: "Insight Analytics",
      logo: companyAvatar("Insight Analytics")
    },
    location: "Remote, India",
    salary: "₹20L – ₹28L / year",
    experience: "4-7 years",
    skills: ["Python", "Machine Learning", "SQL", "Pandas"],
    description: "Build predictive models and derive insights from large datasets.",
    applicants: 96,
    easyApply: false,
    verified: true
  },
  {
    id: 6,
    jobTitle: "Mobile App Developer",
    employmentType: "Full-time",
    workMode: "Hybrid",
    posted: "3d ago",
    company: {
      name: "AppSphere",
      logo: companyAvatar("AppSphere")
    },
    location: "Chennai, Tamil Nadu, India",
    salary: "₹12L – ₹18L / year",
    experience: "2-5 years",
    skills: ["Flutter", "Dart", "Firebase"],
    description: "Develop cross-platform mobile applications with Flutter.",
    applicants: 73,
    easyApply: true,
    verified: false
  },
  {
    id: 7,
    jobTitle: "Product Manager",
    employmentType: "Full-time",
    workMode: "On-site",
    posted: "4d ago",
    company: {
      name: "VisionWare",
      logo: companyAvatar("VisionWare")
    },
    location: "Mumbai, Maharashtra, India",
    salary: "₹24L – ₹35L / year",
    experience: "5-8 years",
    skills: ["Product Strategy", "Agile", "Roadmapping", "Analytics"],
    description: "Lead product vision and coordinate across engineering and design teams.",
    applicants: 115,
    easyApply: false,
    verified: true
  },
  {
    id: 8,
    jobTitle: "QA Automation Engineer",
    employmentType: "Full-time",
    workMode: "Hybrid",
    posted: "7d ago",
    company: {
      name: "QualityFirst",
      logo: companyAvatar("QualityFirst")
    },
    location: "Noida, Uttar Pradesh, India",
    salary: "₹11L – ₹17L / year",
    experience: "3-5 years",
    skills: ["Selenium", "Cypress", "Java", "API Testing"],
    description: "Create and maintain automated test suites for enterprise applications.",
    applicants: 62,
    easyApply: true,
    verified: true
  },
  {
    id: 9,
    jobTitle: "Cybersecurity Analyst",
    employmentType: "Full-time",
    workMode: "Remote",
    posted: "5d ago",
    company: {
      name: "SecureNet Labs",
      logo: companyAvatar("SecureNet Labs")
    },
    location: "Remote, India",
    salary: "₹14L – ₹21L / year",
    experience: "3-6 years",
    skills: ["SIEM", "SOC", "Threat Analysis", "Network Security"],
    description: "Monitor security incidents and improve organizational cyber resilience.",
    applicants: 48,
    easyApply: false,
    verified: true
  },
  {
    id: 10,
    jobTitle: "AI/ML Engineer",
    employmentType: "Full-time",
    workMode: "Hybrid",
    posted: "8d ago",
    company: {
      name: "NeuralWorks AI",
      logo: companyAvatar("NeuralWorks AI")
    },
    location: "Gurugram, Haryana, India",
    salary: "₹22L – ₹32L / year",
    experience: "3-6 years",
    skills: ["Python", "TensorFlow", "PyTorch", "LLMs"],
    description: "Develop and deploy AI models for enterprise applications.",
    applicants: 139,
    easyApply: true,
    verified: true
  }
];

const Card = ({ searchTerm = "" }) => {
  const normalizedSearch = searchTerm.trim().toLowerCase();
  const visibleJobs = jobs.filter((job) =>
    [job.jobTitle, job.company.name, job.location, job.workMode, ...job.skills]
      .join(" ")
      .toLowerCase()
      .includes(normalizedSearch)
  );

  return (
    <>
      <div className="cards-grid">
      {visibleJobs.map((job) => (
        <article key={job.id} className="job-card">
          <div className="job-card__top">
            <div className="job-card__brand">
              <img src={job.company.logo} alt={`${job.company.name} logo`} loading="lazy" />
              <div>
                <h3>{job.company.name}</h3>
                <span className="job-card__tag">{job.workMode} <span aria-hidden="true">·</span> {job.employmentType}</span>
              </div>
            </div>
            <span className="job-card__posted"><span className="posted-dot" />{job.posted}</span>
          </div>

          <div className="job-card__middle">
            <h4>{job.jobTitle}</h4>
            <p>{job.description}</p>
            <div className="job-card__skills">
              {job.skills.map((skill) => <span key={skill}>{skill}</span>)}
            </div>
          </div>

          <div className="job-card__bottom">
            <div className="job-card__details">
              <span className="job-card__location">
              <svg aria-hidden="true" viewBox="0 0 24 24" focusable="false">
                <path d="M12 22s7-6.2 7-13a7 7 0 1 0-14 0c0 6.8 7 13 7 13Zm0-9.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7Z" />
              </svg>
              <span>{job.location}</span>
              </span>
              <span className="job-card__experience">{job.experience} experience</span>
            </div>
            <div className="job-card__bottom-row">
              <div className="job-card__salary">{job.salary}</div>
              <button className="job-card__apply" type="button" aria-label={`View ${job.jobTitle} at ${job.company.name}`}>View role <span aria-hidden="true">↗</span></button>
            </div>
          </div>
        </article>
      ))}
      </div>
      {visibleJobs.length === 0 && (
        <div className="empty-results"><span>⌕</span><h3>No roles found</h3><p>Try another title, company, skill, or location.</p></div>
      )}
    </>
  );
};

export default Card;


