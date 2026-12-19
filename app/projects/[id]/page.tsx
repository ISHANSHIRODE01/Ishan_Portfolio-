import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Github } from "lucide-react";
import { projects } from "@/data";
import { highlights } from "@/data/profile";
import DriftDemo from "@/components/DriftDemo";
import SiteHeader from "@/components/SiteHeader";
import ProjectArt from "@/components/ProjectArt";

type Props = { params: { id: string } };

export function generateStaticParams() {
  return projects.map(project => ({id: String(project.id)}));
}

export function generateMetadata({params}: Props) {
  const project = projects.find(p => String(p.id) === params.id);
  if (!project) notFound();
  return {title: project.title + " | Ishan Shirode", description: highlights[project.id-1].summary};
}

export default function CaseStudy({params}: Props) {
  const project = projects.find(p => String(p.id) === params.id);
  if (!project?.caseStudy) notFound();
  const study = project.caseStudy;
  const next = projects[(projects.indexOf(project)+1)%projects.length];
  const highlight = highlights[project.id-1];
  return <>
    <SiteHeader detail />
    <main className="case wrap" id="main">
      <Link className="out" href="/#projects"><ArrowLeft size={17}/> All projects</Link>
      <div className="case-head">
        <div>
          <p className="job-role">{highlight.category}</p>
          <h1>{project.title}</h1>
          <p>{highlight.summary}</p>
          <a className="primary" href={project.githubLink} target="_blank" rel="noreferrer"><Github size={18}/> View source</a>
        </div>
        <ProjectArt id={project.id}/>
      </div>
      {project.id === 2 && <DriftDemo/>}
      <section className="band split"><h2>The problem</h2>
        <div><p>{study.overview.problem}</p><p>{study.overview.technicalContext}</p></div>
      </section>
      <section className="band split"><h2>How it works</h2>
        <ol>{study.architecture.dataFlow.map(item => <li key={item}>{item}</li>)}</ol>
      </section>
      <section className="band split"><h2>Design decisions</h2>
        <div>{study.technicalDecisions.map(item => <article key={item.decision}><h3>{item.decision}</h3><p>{item.rationale}</p></article>)}</div>
      </section>
      {study.results.length > 0 && <section className="band split"><h2>Results</h2>
        <dl>{study.results.map(result => <div key={result.metric}><dt>{result.metric} · {result.value}</dt><dd>{result.context}</dd></div>)}</dl>
      </section>}
      <div className="foot-row">
        <Link href="/#projects" className="out"><ArrowLeft size={16}/> Projects</Link>
        <Link href={"/projects/"+next.id} className="out">Next project <ArrowRight size={16}/></Link>
      </div>
    </main>
  </>;
}
