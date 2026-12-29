import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, ArrowUp, X } from 'lucide-react';
import { experiences } from './Experience';
import { skillCategories } from './Skills';
import projects from '../projects.json';

const topics = [
  ['introduction | Who is Rishi? | About you | tell me about yourself | background | hello | hi',
    'Rishi Desai is a software engineer who studied Computational Mathematics and Computer Science at the University of Waterloo. His work spans AI tools, web development and data engineering.', '#about'],
  ['Where did he study? | education | school | university degree | college | graduate | Waterloo | major',
    'Rishi studied Computational Mathematics and Computer Science at the University of Waterloo from 2021 to 2026. His coursework included neural networks, statistics and distributed systems.', '#education'],
  ['location | where is he based | Toronto | remote opportunities | availability',
    'Rishi is based in downtown Toronto, Ontario, and lists availability for remote opportunities. Contact him directly for current availability.', '#contact'],
  ['Contact | email | hire | reach | connect | LinkedIn | get in touch',
    'Email Rishi at r25desai@uwaterloo.ca or use the LinkedIn link in Contact.', '#contact'],
  ['resume | CV | download PDF',
    'The résumé covers Rishi’s technical skills, work experience, education and selected projects.', '/RishiResume.pdf'],
  ['Latest role | most recent job | last position | Nue AI | current employer',
    'The latest role listed is Software Engineer at Nue AI in San Mateo, CA, dated June 2026. Rishi worked on subscription pricing, Salesforce synchronization and AI-assisted testing.', '#experience'],
  ['Work experience | employment history | companies | jobs | past employers | where has he worked',
    'Rishi’s experience includes ' + experiences.map(e => e.company).join(', ') + '. Expand a role for its dates and accomplishments.', '#experience'],
  ['What projects has he built? | portfolio | side projects | github',
    'Featured work includes Aura App, a Reddit data pipeline and a neural network for fake news detection. Each project links to its source code.', '#projects'],
  ['impact | accomplishments | achievements | results',
    'At Intact, Rishi reduced release times by 60% and manual testing errors by 98%. At MedMe Health, he helped cut appointment setup time by 94%.', '/RishiResume.pdf'],
  ['Skills | technologies | tech stack | tools | programming languages | frameworks',
    'Rishi uses Python, Java, TypeScript, Go and SQL. His stack includes React, Spring, PostgreSQL, Spark, PyTorch and AWS.', '#skills'],
  ['web development | frontend | front end | React | TypeScript',
    'Rishi built React and TypeScript features for appointment workflows at MedMe Health. His web projects include Aura App and Spotify Song Searcher.', '#projects'],
  ['AI projects | what AI projects has he built | machine learning projects',
    'Aura App turns mood descriptions into personalized readings. Rishi also built a neural network for fake news detection and a phishing email classifier using Hugging Face Transformers.', '#projects'],
  ['AI | AI experience | machine learning | artificial intelligence | automation | Claude | agents | MCP',
    'At Nue AI, Rishi built Claude Code skills for incident triage and Playwright regression testing. He also built Aura App and a privacy classifier using FastAPI and Hugging Face Transformers.', '/RishiResume.pdf'],
  ['Data engineering | pipelines | ETL | AWS | cloud | backend experience',
    'At Intact, Rishi built Python pipelines with Snowflake, Databricks, Spark and PostgreSQL, using Airflow and AWS for orchestration and processing.', '#experience'],
  ['phishing | email classifier | cybersecurity | privacy classifier',
    'Rishi built a phishing email classifier with Python, FastAPI, Hugging Face Transformers and Streamlit. It explains security signals from email content and metadata.', '/RishiResume.pdf'],
  ...projects.map(p => [p.title + ' | ' + p.tech.join(' '), p.title + ' — ' + p.description, p.github]),
  ...experiences.flatMap(e => [
    [e.company, [e.role + ' at ' + e.company, e.location, e.period].join(' · ') + '. ' + e.achievements[0], '#experience'],
    ...e.achievements.map(line => [e.company + ' ' + line, e.company + ' — ' + line, '#experience'])
  ]),
  ...skillCategories.map(c => [c.title + ' | ' + c.skills.join(' '), c.title + ' — ' + c.skills.join(', '), '#skills'])
];

// Fit a nearest-neighbor text classifier to example questions and portfolio passages.
const stop = new Set('done doing uses use used built build any had what which does do did is are was has have his he she the at about a an of in on with tell me rishi desai you your how can i for and to show some please where who'.split(' '));
function tokens(text) {
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
    .replace(/['’]s\b/g,'').match(/[a-z0-9+#]+/g)?.filter(w => !stop.has(w)) || [];
}
const examples = topics.flatMap(([labels, answer, source]) =>
  labels.split(' | ').map(label => ({ words: new Set(tokens(label)), answer, source })));
const frequency = new Map();
for (const {words} of examples) {
  for (const word of words) frequency.set(word, (frequency.get(word) || 0) + 1);
}
function weight(word) {
  return 1 + Math.log((examples.length + 1) / (1 + (frequency.get(word) || 0)));
}
function answerFor(question) {
  const query = new Set(tokens(question));
  if (!query.size && /rishi|who are you/i.test(question)) query.add("introduction");
  let best = .29;
  let result = {answer: 'I couldn’t find that in Rishi’s portfolio or résumé. Try a company, project or skill, or contact Rishi directly.', source: '#contact'};
  for (const sample of examples) {
    let common = 0, total = 0;
    for (const word of query) {
      total += weight(word);
      if (sample.words.has(word)) common += weight(word);
    }
    const coverage = common / (total || 1);
    const score = coverage * (0.65 + 0.35 * common / (common + sample.words.size || 1));
    if (score > best) {
      best = score;
      result = sample;
    }
  }
  return result;
}

export default function Assistant() {
  const dialog = useRef(null);
  const log = useRef(null);
  const [history, setHistory] = useState([]);
  const [draft, setDraft] = useState('');
  useEffect(() => { log.current.scrollTop = log.current.scrollHeight; }, [history]);
  function ask(question) {
    if (!question.trim()) return;
    setHistory(previous => [...previous, { question, ...answerFor(question) }]);
    setDraft('');
  }
  return <>
    <button className="ask" onClick={() => dialog.current.showModal()} aria-label="Ask about Rishi">
      <Sparkles size={19}/><span className="hidden sm:block">Ask about Rishi</span>
    </button>
    <dialog ref={dialog} className="assistant" aria-label="Ask about Rishi">
      <div className="flex items-center justify-between px-5 py-3 border-b border-white/10">
        <strong>Ask about Rishi</strong>
        <button className="p-2" aria-label="Close assistant" onClick={() => dialog.current.close()}><X/></button>
      </div>
      <div ref={log} role="log" className="overflow-y-auto p-5 space-y-4">
        <p className="text-white/70 text-sm">Ask a question about Rishi’s work. Answers come from his portfolio and résumé. Questions stay on this device.</p>
        {history.map(({question, answer, source}, index) => <div key={index}>
          <p className="question">{question}</p>
          <p>{answer}</p>
          <a className="text-green-300 inline-block pt-2" href={source} target={source.startsWith('#') ? '_self' : '_blank'} rel="noreferrer" onClick={() => dialog.current.close()}>
            {source.startsWith('#') ? 'View ' + source.slice(1) : source.endsWith('pdf') ? 'Open résumé' : 'View GitHub repository'} ↗
          </a>
        </div>)}
      </div>
      <div className="flex gap-2 flex-wrap px-4 pb-3">
        {['Latest role','AI projects','Skills','Contact'].map(q => <button key={q} className="rounded-full border border-white/20 text-sm py-2 px-3" onClick={() => ask(q)}>{q}</button>)}
      </div>
      <form className="flex gap-2 p-3 border-t border-white/10" onSubmit={e => {e.preventDefault();ask(draft);}}>
        <input className="bg-transparent flex-1 min-w-0 p-2" aria-label="Question" placeholder="Ask a question…" maxLength={400} value={draft} onChange={e => setDraft(e.target.value)}/>
        <button className="rounded-full bg-purple-600 p-3" aria-label="Send question"><ArrowUp size={19}/></button>
      </form>
    </dialog>
  </>;
}
