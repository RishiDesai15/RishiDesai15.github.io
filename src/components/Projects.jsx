import React, { useState, useEffect, useRef } from 'react';
import { X, Github, Expand, ArrowUpRight } from 'lucide-react';
import projects from '../projects.json';

import { PipelineSample, AppointmentSample } from './ProjectSamples';

const samples = {
  'Reddit Data Engineer Pipeline': PipelineSample,
  'Appointment Configuration Tool': AppointmentSample
};

function Preview({ project, close }) {
  const Sample = samples[project.title];
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    node.showModal();
    return () => node.close();
  }, []);
  return <dialog ref={ref} aria-label={project.title} onCancel={close} className="preview">
    <div className="flex justify-between items-center p-4">
      <strong>{project.title}</strong>
      <button onClick={close} aria-label="Close preview" className="p-2"><X/></button>
    </div>
    {project.demo
      ? <iframe title={project.title} src={project.demo} className="w-full h-[65dvh]" />
      : <img className="w-full max-h-[65dvh] object-contain" src={project.image} alt={project.alt}/>}
    {Sample && <Sample />}
    <div className="flex flex-wrap gap-4 p-5">
      {project.demo && <a className="text-green-300" href={project.demo} target="_blank" rel="noreferrer">Open live app ↗</a>}
      <a href={project.github} target="_blank" rel="noreferrer">View on GitHub ↗</a>
    </div>
  </dialog>;
}

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [preview, setPreview] = useState(null);
  const visible = projects.filter(p => filter === 'All' || p.categories.includes(filter));
  return <section id="projects" className="py-24 px-5 max-w-7xl mx-auto">
    <h2 className="text-4xl md:text-5xl font-bold text-center">Featured <span className="accent">Projects</span></h2>
    <div className="filters">
      {['All','AI','Web','Data','Games'].map(name =>
        <button key={name} aria-pressed={filter === name} onClick={() => setFilter(name)}>{name}</button>)}
    </div>
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {visible.map(p => <article className="project" key={p.title}>
        <button className="project-cover" aria-label={'Preview '+p.title} onClick={() => setPreview(p)}>
          <img loading="lazy" src={p.image} alt={p.alt}/>
          <Expand size={34}/>
        </button>
        <div className="flex flex-1 flex-col gap-4 p-5">
          <h3 className="font-bold text-xl">{p.title}</h3>
          <p className="text-white/70 text-sm leading-relaxed">{p.description}</p>
          <div className="flex flex-wrap gap-2 text-xs text-purple-200 mb-3">
            {p.tech.map(t => <span key={t} className="bg-purple-400/10 py-1 px-2 rounded">{t}</span>)}
          </div>
          <div className="mt-auto flex justify-between items-center border-t border-white/10 pt-3 text-sm">
            <button className="flex items-center gap-1 text-green-300 py-3" onClick={() => setPreview(p)}>{p.demo ? 'Live preview' : samples[p.title] ? 'Try sample' : 'View image'} <ArrowUpRight size={16}/></button>
            <a href={p.github} className="flex items-center gap-2 py-3" target="_blank" rel="noreferrer"><Github size={16}/> GitHub</a>
          </div>
        </div>
      </article>)}
    </div>
    {preview && <Preview project={preview} close={() => setPreview(null)}/>}
  </section>;
}
