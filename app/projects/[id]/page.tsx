import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from "lucide-react";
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
          <div className="case-links">
            {project.liveLink && <a className="primary" href={project.liveLink} target="_blank" rel="noreferrer">Open live app <ArrowUpRight size={18}/></a>}
            <a className={project.liveLink ? "secondary" : "primary"} href={project.githubLink} target="_blank" rel="noreferrer"><Github size={18}/> View source</a>
            {project.benchmarkLink && <a className="secondary" href={project.benchmarkLink} target="_blank" rel="noreferrer">Benchmark report <ArrowUpRight size={18}/></a>}
          </div>
        </div>
        <ProjectArt id={project.id}/>
      </div>
      <section className="band split"><h2>The problem</h2>
        <div><p>{study.overview.problem}</p><p>{study.overview.technicalContext}</p></div>
      </section>
      <section className="band split"><h2>How it works</h2>
        <ol>{study.architecture.dataFlow.map(item => <li key={item}>{item}</li>)}</ol>
      </section>
      {project.id === 2 && <DriftDemo/>}
      <section className="band split"><h2>Design decisions</h2>
        <div>{study.technicalDecisions.map(item => <article key={item.decision}><h3>{item.decision}</h3><p>{item.rationale}</p></article>)}</div>
      </section>
      {study.results.length > 0 && <section className="band split"><h2>Results</h2>
        {project.id === 2 ? <div className="benchmark">
          <table>
            <caption>Mean scores across 28 ELEC2 batches</caption>
            <thead><tr><th scope="col">Strategy</th><th scope="col">Accuracy</th><th scope="col">F1</th></tr></thead>
            <tbody>{study.results.map(row => <tr key={row.metric}>
              <th scope="row">{row.metric}</th><td>{row.accuracy}</td><td>{row.f1}</td>
            </tr>)}</tbody>
          </table>
          <p>F1 measures how well the model identifies above-average prices, balancing precision and recall.</p>
          {study.results.slice(1).map(row => <p key={row.metric}>{row.context}</p>)}
        </div> : <dl>{study.results.map(result => <div key={result.metric}><dt>{result.metric} · {result.value}</dt><dd>{result.context}</dd></div>)}</dl>}
      </section>}
      {project.id === 2 && <section className="band split"><h2>What I learned</h2>
        <div><p>{study.lessonsLearned[0]}</p><p>For a forecasting experiment, I would predict the next interval using only information available beforehand.</p></div>
      </section>}
      <div className="foot-row">
        <Link href="/#projects" className="out"><ArrowLeft size={16}/> Projects</Link>
        <Link href={"/projects/"+next.id} className="out">Next project <ArrowRight size={16}/></Link>
      </div>
    </main>
  </>;
}
