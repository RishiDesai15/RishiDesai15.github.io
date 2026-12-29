import React, { useState } from 'react';

const stages = [
  ['Reddit API', 'Collect post titles, scores and comment counts.', 'Raw post · score 127 · 18 comments'],
  ['S3', 'Store the extracted posts in a batch for processing.', 'posts.csv · 1 sample row'],
  ['Glue', 'Convert the fields to typed columns and prepare them for analysis.', 'score: integer · comments: integer'],
  ['Athena', 'Query the cleaned sample to compare discussion and votes.', '18 comments ÷ 127 points ≈ 0.14 comments per point'],
  ['Redshift', 'Load the results into the warehouse for reporting.', 'Daily report · 127 points · 18 comments']
];

export function PipelineSample() {
  const [stage, setStage] = useState(0);
  return <div className="sample">
    <h3>Pipeline walkthrough · sample data</h3>
    <div className="flex flex-wrap gap-2 my-4">
      {stages.map(([name], index) => <button key={name} aria-pressed={stage === index} onClick={() => setStage(index)}>{name}</button>)}
    </div>
    <div aria-live="polite">
      <p>{stages[stage][1]}</p>
      <p className="mt-2 font-mono text-green-300">{stages[stage][2]}</p>
    </div>
  </div>;
}

export function AppointmentSample() {
  const [minutes, setMinutes] = useState(30);
  const [reminders, setReminders] = useState(true);
  return <div className="sample">
    <h3>Compare appointment settings · sample data</h3>
    <p className="my-3">The original appointment lasts 15 minutes with reminders off.</p>
    <label>Duration
      <select className="ml-3 p-2 bg-black rounded" value={minutes} onChange={e => setMinutes(Number(e.target.value))}>
        {[15,30,45,60].map(n => <option key={n} value={n}>{n} min</option>)}
      </select>
    </label>
    <label className="block py-4"><input type="checkbox" checked={reminders} onChange={e => setReminders(e.target.checked)}/> Enable reminders</label>
    <div className="text-green-300 font-mono" aria-live="polite">
      {minutes !== 15 && <p>duration: 15 → {minutes} min</p>}
      {reminders && <p>reminders: off → on</p>}
      {minutes === 15 && !reminders && <p>No differences</p>}
    </div>
  </div>;
}
