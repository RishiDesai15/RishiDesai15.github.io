import React, { useEffect, useRef } from 'react';
import { ArrowDown, ArrowDownRight, FileText } from 'lucide-react';

export function Aurora({ ambient = false }) {
  const canvas = useRef(null);
  useEffect(() => {
    const node = canvas.current;
    const ctx = node.getContext('2d');
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let frame, width, height, visible = true, pointer = 0, offset = 0, last = -100;
    function draw(time) {
      if (!motion.matches && visible) frame = requestAnimationFrame(draw);
      if (time - last < 32) return;
      last = time;
      const t = motion.matches ? 0 : time / (ambient ? 5200 : 2700);
      offset += (pointer - offset) * .045;
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';
      for (let band = 0; band < 2; band++) {
        const color = band ? '41,235,151' : '143,64,255';
        for (let line = 0; line < 64; line++) {
          const f = line / 64;
          ctx.beginPath();
          for (let x = -5; x < width + 6; x += 5) {
            const u = band ? 1 - x / width : x / width;
            const wave = Math.sin(5 * u + t + f * 1.6 + band) * .054;
            const baseline = ambient ? .18 + .58 * u : .54 + .39 * u;
            const y = baseline + wave + f * (.27 + .12 * Math.cos(7 * u - t)) + offset * (.5 - u) * .12;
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
      last = -100;
      draw(0);
    }
    const move = e => { pointer = e.clientX / width - .5; };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; restart(); });
    observer.observe(node);
    window.addEventListener('resize', restart);
    window.addEventListener('pointermove', move);
    motion.addEventListener('change', restart);
    return () => {
      observer.disconnect();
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
