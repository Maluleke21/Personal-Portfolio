import React from "react";
import { Container } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import healthcare from "../../Assets/Projects/healthcare.webp";
import fitforge from "../../Assets/Projects/fitforge.svg";
import fredrose from "../../Assets/Projects/fredrose.webp";

const projectGraphic = (label, subtitle) =>
  "data:image/svg+xml;charset=utf-8," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 420"><rect width="800" height="420" fill="#222821"/><path d="M80 320H720M80 100H720" stroke="#77865a" stroke-width="2"/><text x="400" y="200" fill="#e8ebdf" text-anchor="middle" font-family="sans-serif" font-size="58" font-weight="bold">' + label + '</text><text x="400" y="250" fill="#b6c29b" text-anchor="middle" font-family="sans-serif" font-size="24">' + subtitle + '</text></svg>'
  );

const projects = [
  {
    title: "VUTIVI",
    stack: "Python · PostgreSQL · RAG (planned)",
    image: projectGraphic("VUTIVI", "Financial intelligence"),
    alt: "VUTIVI project title graphic",
    description: "An in-development financial intelligence platform for South African economic data. The local scaffold outlines incremental ingestion, structured analytics and evidence-grounded retrieval; data integrations and cloud infrastructure are planned.",
    href: "https://github.com/Maluleke21/VUTIVI",
    linkText: "View GitHub repository"
  },
  {
    title: "Job Application MCP",
    stack: "Python · MCP · RSS · Windows Task Scheduler",
    image: projectGraphic("JOB MCP", "Workflow automation"),
    alt: "Job Application MCP project title graphic",
    description: "A local MCP server and scheduled worker that discovers vacancies from supported feeds, filters opportunities and supports configurable application delivery and history.",
    href: "https://github.com/Maluleke21/job-apply-mcp",
    linkText: "View GitHub repository"
  },
  {
    title: "PayDawg",
    stack: "Python · FastAPI · USDC · Base Sepolia",
    image: projectGraphic("PayDawg", "Stablecoin checkout prototype"),
    alt: "PayDawg project title graphic",
    description: "A testnet stablecoin checkout prototype exploring merchant payment verification, transaction lifecycle management and webhook delivery. Source repository is private."
  },
  {
    title: "Healthcare_DB",
    stack: "Python · pandas · PostgreSQL",
    image: healthcare,
    alt: "Gender analysis chart from the healthcare ETL notebook",
    description: "I transformed nested CDC API records into relational tables, then used SQL and a Jupyter notebook to explore the cleaned healthcare data.",
    href: "https://github.com/Maluleke21/healthcare_db-etl-pipeline",
    linkText: "View GitHub repository"
  },
  {
    title: "FikelaXFit",
    stack: "React · TypeScript · Express · PostgreSQL",
    image: fitforge,
    brand: true,
    alt: "Fitness application icon",
    description: "A mobile-first fitness app for planning workouts, tracking nutrition, and reviewing progress. A React frontend and Express API use Better Auth and PostgreSQL to keep fitness records tied to each account. Source repository is private.",
    href: "https://fitforge-web-9td2.onrender.com",
    linkText: "Open live test site"
  },
  {
    title: "Fredrose Security Services",
    stack: "React · TypeScript · Vite",
    image: fredrose,
    alt: "Team photograph from the Fredrose Security Services website",
    description: "I built a responsive website for a security company in Malamulele. Visitors can explore guarding and security systems, find emergency contact details, and request a security assessment. Source repository is private."
  }
];

export default function Projects() {
  return (
    <main className="project-section selected-work">
      <Container>
        <h1>Selected <span className="accent">projects</span></h1>
        <div className="work-grid">
          {projects.map(project => <ProjectCard key={project.title} {...project} />)}
        </div>
      </Container>
    </main>
  );
}
