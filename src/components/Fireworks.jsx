import { useEffect, useRef } from 'react';

export default function Fireworks() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    const particles = [];
    let frame = 0;
    let animationId;
    let width = 0;
    let height = 0;
    const colors = ['#ff75c3', '#a979ff', '#58caff', '#ffd1ec', '#ffffff'];

    function resize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    }

    function burst() {
      const x = width * (0.12 + Math.random() * 0.76);
      const y = height * (0.12 + Math.random() * 0.45);
      for (let i = 0; i < 32; i += 1) {
        const angle = (Math.PI * 2 * i) / 32;
        const speed = 1.2 + Math.random() * 2.6;
        particles.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life: 52 + Math.random() * 26, color: colors[Math.floor(Math.random() * colors.length)], size: 1.3 + Math.random() * 2.4 });
      }
    }

    function animate() {
      context.clearRect(0, 0, width, height);
      frame += 1;
      if (frame % 25 === 0) burst();
      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const particle = particles[i];
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vy += 0.018;
        particle.life -= 1;
        context.globalAlpha = Math.max(0, particle.life / 78);
        context.fillStyle = particle.color;
        context.shadowBlur = 12;
        context.shadowColor = particle.color;
        context.beginPath();
        context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        context.fill();
        if (particle.life <= 0) particles.splice(i, 1);
      }
      context.globalAlpha = 1;
      context.shadowBlur = 0;
      animationId = window.requestAnimationFrame(animate);
    }

    resize();
    window.addEventListener('resize', resize);
    animationId = window.requestAnimationFrame(animate);
    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas className="fireworks-canvas" ref={canvasRef} aria-hidden="true" />;
}
