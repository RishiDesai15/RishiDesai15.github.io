import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [open, setOpen] = useState(false);
  return <header className="fixed inset-x-0 top-0 z-40 bg-black/75 backdrop-blur-xl" onKeyDown={e => { if (e.key === 'Escape') setOpen(false); }}>
    <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
      <a href="#home" className="font-bold text-2xl tracking-tighter" onClick={() => setOpen(false)}>RD<span className="text-green-400">.</span></a>
      <button className="md:hidden p-2" aria-label="Navigation" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      <div className={(open ? 'flex' : 'hidden') + ' absolute inset-x-0 top-full flex-col bg-black p-6 md:static md:flex md:flex-row md:bg-transparent md:p-0 gap-6'}>
        {['About','Education','Skills','Experience','Projects','Contact'].map(item =>
          <a key={item} href={'#'+item.toLowerCase()} onClick={() => setOpen(false)} className="text-sm text-white/80 hover:text-green-300">{item}</a>)}
      </div>
    </nav>
    {open && <button aria-label="Dismiss navigation" className="absolute top-full inset-x-0 h-screen -z-10 md:hidden" onClick={() => setOpen(false)}/>}
  </header>;
}
