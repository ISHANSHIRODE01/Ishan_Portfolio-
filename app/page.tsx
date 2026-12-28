import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowRight, ArrowUp, ArrowUpRight, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { projects, socialMedia } from "@/data";
import { certifications, email, highlights, jobs, skills } from "@/data/profile";
import SiteHeader from "@/components/SiteHeader";
import Landscape from "@/components/Landscape";
import ProjectArt from "@/components/ProjectArt";

function SocialLinks() {
  return <div className="socials">
    <a href={socialMedia[0].link} aria-label="GitHub" title="GitHub" target="_blank" rel="noreferrer"><Github />GitHub</a>
    <a href={socialMedia[1].link} aria-label="LinkedIn" title="LinkedIn" target="_blank" rel="noreferrer"><Linkedin />LinkedIn</a>
    <a href={"mailto:" + email} aria-label="Email Ishan" title="Email Ishan"><Mail />Email</a>
  </div>;
}

export default function Home() {
  return <>
    <SiteHeader />
    <main id="main">
      <section className="hero" id="overview" aria-labelledby="identity">
        <div className="hero-in wrap">
        <div className="intro">
          <div className="status">
            <span className="available">Open to work</span>
            <span><MapPin size={15} /> Mumbai, India</span>
          </div>
          <h1 id="identity">Ishan Shirode<span>.</span></h1>
          <p className="role">AI/ML Engineer &amp; Python Developer</p>
          <p className="summary">I build Python APIs at Blackhole Infiverse. My projects include a research assistant with verifiable citations and a dashboard for monitoring model drift.</p>
          <div className="actions">
            <a href="#projects" className="primary">View projects <ArrowDownRight size={19} /></a>
            <a className="secondary" href="#contact">Get in touch <ArrowUpRight size={18}/></a>
          </div>
          <SocialLinks />
        </div>
        <Landscape />
        </div>
      </section>

      <section className="band" id="projects">
        <div className="wrap">
          <div className="section-head">
            <h2>Selected projects<span>.</span></h2>
            <a className="out" href={socialMedia[0].link + "?tab=repositories"} target="_blank" rel="noreferrer">All repositories <ArrowUpRight size={17}/></a>
          </div>
          <div className="project-list">
            {projects.map(project => {
              const h = highlights[project.id-1];
              return <article className="project" key={project.id}>
                <ProjectArt id={project.id}/>
                {project.liveLink && <a href={project.liveLink} className="demo-link" target="_blank" rel="noreferrer" aria-label={"Open "+h.title+" live app"}>Live app <ArrowUpRight size={15}/></a>}
                <div className="project-info">
                  <div className="discipline">{h.category}</div>
                  <h3><Link href={"/projects/"+project.id}>{h.title}</Link></h3>
                  <p>{h.summary}</p>
                  <ul className="tags">{h.tech.map(t => <li key={t}>{t}</li>)}</ul>
                  <div className="card-foot">
                    <span>Read case study <ArrowRight size={16}/></span>
                    <a href={project.githubLink} aria-label={"Code on GitHub for "+h.title} target="_blank" rel="noreferrer"><Github size={18}/> Code</a>
                  </div>
                </div>
              </article>;
            })}
          </div>
        </div>
      </section>

      <section id="experience" className="band">
        <div className="wrap split">
          <div><h2>Experience</h2>
            <div className="portrait">
              <Image src="/profile.png" alt="Ishan Shirode" width={84} height={84}/>
              <p>I started in analytics and moved into backend engineering and applied AI. I especially enjoy tracking down why a system failed and writing a test that catches it next time.</p>
            </div>
          </div>
          <div>{jobs.map(job => (
            <article className="job" key={job.company}>
              <div className="job-top"><h3>{job.company}</h3><span>{job.dates}</span></div>
              <p className="job-role">{job.title}</p>
              {job.detail && <p className="job-detail">{job.detail}</p>}
              <ul>{job.work.map(item => <li key={item}>{item}</li>)}</ul>
            </article>
          ))}</div>
        </div>
      </section>

      <section className="band" id="skills">
        <div className="wrap split">
          <h2>Technical skills</h2>
          <dl>{skills.map(([group,tools]) => <div key={group}><dt>{group}</dt><dd>{tools}</dd></div>)}</dl>
        </div>
      </section>
      <section className="band" id="education">
        <div className="wrap split">
          <h2>Education</h2>
          <div>
            <h3>B.E. in Artificial Intelligence &amp; Machine Learning</h3>
            <p>Universal College of Engineering, Mumbai University · 2022 – 2026</p>
            <details>
              <summary>Certifications &amp; campus roles</summary>
              {certifications.map(c => <a className="out" target="_blank" rel="noreferrer" key={c.name} href={c.link}>{c.name}<ArrowUpRight size={16}/></a>)}
              <p>Student Council Anti-Ragging Head · Joint Digital Head, AS&amp;H Department</p>
            </details>
          </div>
        </div>
      </section>
    </main>
    <footer className="band" id="contact">
      <div className="wrap">
        <h2>Get in touch</h2>
        <p>I’m open to full-time roles in AI/ML and Python backend engineering.</p>
        <a className="email" href={"mailto:"+email}>{email}<ArrowUpRight/></a>
        <div className="foot-row"><SocialLinks/><a className="out" href="#overview">Back to top <ArrowUp size={16}/></a></div>
      </div>
    </footer>
  </>;
}
