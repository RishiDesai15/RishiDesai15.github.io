import React, { useEffect, useRef } from 'react';
import { ArrowDown, ArrowDownRight, FileText } from 'lucide-react';

// Each ribbon runs from its own edge (u = 0) to the opposite edge.
const curves = {
  home: (u, t, f, band) => .54 + .39 * u + .054 * Math.sin(5*u + t + 1.6*f + band)
    + f * (.27 + .12 * Math.cos(7*u - t)),
  about: (u, t, f, band) => .18 + .55*u + .09*Math.sin(5*u + t + band + f) + .24*f,
  education: (u, t, f, band) => .68 - .4*Math.sin(Math.PI*u) + .09*Math.sin(7*u - t + band) - .22*f,
  skills: (u, t, f, band) => .44 + .2*Math.sin(10*u + 1.3*t + 1.8*f + band) + .15*f,
  experience: (u, t, f, band) => .78 - .59*u + .08*Math.cos(6*u - t + band) - .22*f,
  projects: (u, t, f, band) => .39 + .23*Math.cos(7*u + t + band + 2*f) + .21*f,
  contact: (u, t, f, band) => .24 + .42*Math.sin(Math.PI*u) + .1*Math.cos(5*u - t + band) + .18*f
};

export function Aurora({ ambient = false }) {
  const canvas = useRef(null);
  useEffect(() => {
    const node = canvas.current;
    const ctx = node.getContext('2d');
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const sections = ambient
      ? Array.from(node.parentElement.parentElement.querySelectorAll(':scope > section'))
      : [];
    let current = ambient ? curves.about : curves.home;
    let next = current;
    let blend = 0;

    function updateSection() {
      const previous = current;
      current = curves.about;
      blend = 0;
      // Morph while the boundary between two sections crosses the viewport.
      for (const section of sections) {
        const top = section.getBoundingClientRect().top / window.innerHeight;
        if (top >= .82) break;
        next = curves[section.id] || current;
        if (top <= .18 || motion.matches) {
          if (top <= .5) current = next;
          continue;
        }
        const progress = (.82 - top) / .64;
        blend = progress * progress * (3 - 2 * progress);
        break;
      }
      if (motion.matches && previous !== current && visible) draw(0);
    }

    let frame, width, height, visible = true, pointer = 0, offset = 0, last = -100;
    function draw(time) {
      if (!motion.matches && visible) frame = requestAnimationFrame(draw);
      if (!motion.matches && time - last < 32) return;
      last = time;
      const t = motion.matches ? 0 : time / (ambient ? 5200 : 2700);
      offset = motion.matches ? 0 : offset + (pointer - offset) * .045;
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';
      for (let band = 0; band < 2; band++) {
        const color = band ? '41,235,151' : '143,64,255';
        for (let line = 0; line < 64; line++) {
          const f = line / 64;
          ctx.beginPath();
          for (let x = -5; x < width + 6; x += 5) {
            const u = band ? 1 - x / width : x / width;
            const start = current(u, t, f, band);
            const displacement = blend ? (next(u, t, f, band) - start) * blend : 0;
            const y = start + displacement + offset * (.5 - u) * .12;
            ctx.lineTo(x, y * height);
          }
          ctx.lineWidth = line % 5 ? 1 : 2;
          ctx.strokeStyle = 'rgba(' + color + ',' + (.04 + .29 * (1-f)**3) + ')';
          ctx.stroke();
        }
      }
    }
    function restart() {
      cancelAnimationFrame(frame);
      const scale = Math.min(devicePixelRatio, 1.6);
      width = node.clientWidth;
      height = node.clientHeight;
      node.width = width * scale;
      node.height = height * scale;
      ctx.setTransform(scale,0,0,scale,0,0);
      if (ambient) updateSection();
      last = -100;
      draw(0);
    }
    const move = e => { pointer = e.clientX / width - .5; };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; restart(); });
    observer.observe(node);
    const layout = new ResizeObserver(updateSection);
    sections.forEach(section => layout.observe(section));
    if (ambient) window.addEventListener('scroll', updateSection, { passive: true });
    window.addEventListener('resize', restart);
    window.addEventListener('pointermove', move);
    motion.addEventListener('change', restart);
    return () => {
      observer.disconnect();
      layout.disconnect();
      window.removeEventListener('scroll', updateSection);
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', restart);
      window.removeEventListener('pointermove', move);
      motion.removeEventListener('change', restart);
    };
  }, [ambient]);
  return <canvas ref={canvas} aria-hidden="true" />;
}

export default function Hero() {
  return <section id="home" className="intro">
    <Aurora />
    <div className="intro-copy">
      <p className="eyebrow">Software Engineer</p>
      <h1>Rishi <span>Desai</span></h1>
      <p className="intro-line">I build AI tools, web apps, and the data pipelines behind them.</p>
      <div className="flex justify-center gap-3">
        <a href="#projects" className="action primary">View my work <ArrowDownRight size={18}/></a>
        <a href="/RishiResume.pdf" className="action" target="_blank" rel="noreferrer"><FileText size={16}/> Resume</a>
      </div>
    </div>
    <a href="#about" aria-label="Scroll to About Me" className="absolute bottom-8 p-3"><ArrowDown/></a>
  </section>;
}
