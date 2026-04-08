import { useEffect, useRef } from "react";

interface Props {
  phase?: number; // 0=hero, 1=about, 2=skills, 3=contact
}

interface Star {
  x: number;
  y: number;
  z: number;
}

interface Particle {
  x: number;
  y: number;
  z: number;
  radius: number;
  hue: number;
}

export default function Background3D({ phase = 0 }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animFrameRef = useRef<number>(0);
  const phaseRef = useRef(phase);
  const smoothPhaseRef = useRef(phase);

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let W = window.innerWidth;
    let H = window.innerHeight;
    canvas.width = W;
    canvas.height = H;

    const STAR_COUNT = 600;
    const PARTICLE_COUNT = 90;
    const FOV = 300;

    const stars: Star[] = Array.from({ length: STAR_COUNT }, () => ({
      x: (Math.random() - 0.5) * W * 3,
      y: (Math.random() - 0.5) * H * 3,
      z: Math.random() * 1200,
    }));

    const particles: Particle[] = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: (Math.random() - 0.5) * W * 2,
      y: (Math.random() - 0.5) * H * 2,
      z: Math.random() * 800 + 100,
      radius: 40 + Math.random() * 80,
      hue: 190 + Math.random() * 60,
    }));

    let t = 0;

    // Phase configs
    const phaseConfig = [
      { speed: 3.0, hueShift: 0,  nebulaAlpha: 0.12, ringAlpha: 0.24, bg: [0, 8, 20] },    // hero - fast warp
      { speed: 0.8, hueShift: 20, nebulaAlpha: 0.22, ringAlpha: 0.18, bg: [2, 10, 25] },   // about - slow drift
      { speed: 0.4, hueShift: 40, nebulaAlpha: 0.30, ringAlpha: 0.12, bg: [5, 12, 30] },   // skills - misty
      { speed: 0.15,hueShift: 60, nebulaAlpha: 0.15, ringAlpha: 0.08, bg: [0, 5, 18] },    // contact - stillness
    ];

    function lerp(a: number, b: number, t: number) {
      return a + (b - a) * t;
    }

    function project(x: number, y: number, z: number) {
      const scale = FOV / z;
      return { sx: x * scale + W / 2, sy: y * scale + H / 2, scale };
    }

    function draw() {
      t += 0.008;

      // Smoothly interpolate phase
      const target = phaseRef.current;
      smoothPhaseRef.current = lerp(smoothPhaseRef.current, target, 0.025);
      const sp = smoothPhaseRef.current;

      // Interpolate config between integer phases
      const pFloor = Math.min(Math.floor(sp), phaseConfig.length - 1);
      const pCeil = Math.min(pFloor + 1, phaseConfig.length - 1);
      const pFrac = sp - pFloor;
      const cfg = {
        speed: lerp(phaseConfig[pFloor].speed, phaseConfig[pCeil].speed, pFrac),
        hueShift: lerp(phaseConfig[pFloor].hueShift, phaseConfig[pCeil].hueShift, pFrac),
        nebulaAlpha: lerp(phaseConfig[pFloor].nebulaAlpha, phaseConfig[pCeil].nebulaAlpha, pFrac),
        ringAlpha: lerp(phaseConfig[pFloor].ringAlpha, phaseConfig[pCeil].ringAlpha, pFrac),
        bg: phaseConfig[pFloor].bg.map((v, i) =>
          Math.round(lerp(v, phaseConfig[pCeil].bg[i], pFrac))
        ),
      };

      const bgColor = `rgb(${cfg.bg[0]}, ${cfg.bg[1]}, ${cfg.bg[2]})`;
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, W, H);

      // Nebula clouds
      for (const p of particles) {
        p.z -= cfg.speed * 0.15;
        if (p.z <= 0) {
          p.z = 900;
          p.x = (Math.random() - 0.5) * W * 2;
          p.y = (Math.random() - 0.5) * H * 2;
        }
        const { sx, sy, scale } = project(p.x, p.y, p.z);
        const r = p.radius * scale * 4;
        const alpha = Math.min(cfg.nebulaAlpha, scale * 0.1);
        const hue = p.hue + cfg.hueShift;
        const grad = ctx.createRadialGradient(sx, sy, 0, sx, sy, r);
        grad.addColorStop(0, `hsla(${hue}, 80%, 55%, ${alpha})`);
        grad.addColorStop(1, `hsla(${hue}, 70%, 30%, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Stars
      for (const star of stars) {
        const prev = project(star.x, star.y, star.z + cfg.speed * 8);
        star.z -= cfg.speed;
        if (star.z <= 1) {
          star.z = 1200;
          star.x = (Math.random() - 0.5) * W * 3;
          star.y = (Math.random() - 0.5) * H * 3;
        }
        const { sx, sy, scale } = project(star.x, star.y, star.z);
        const size = Math.max(0.3, scale * 1.8);
        const brightness = Math.min(1, scale * 1.2);

        // Trail (only visible when speed is high)
        const trailAlpha = Math.min(0.6, brightness * (cfg.speed / 3.0));
        if (trailAlpha > 0.02) {
          ctx.beginPath();
          ctx.moveTo(prev.sx, prev.sy);
          ctx.lineTo(sx, sy);
          ctx.strokeStyle = `hsla(210, 80%, 90%, ${trailAlpha})`;
          ctx.lineWidth = size * 0.6;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(sx, sy, size, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(210, 70%, 95%, ${brightness})`;
        ctx.fill();
      }

      // Rotating ring
      const cx = W / 2 + Math.sin(t * 0.4) * 50;
      const cy = H / 2 + Math.cos(t * 0.3) * 30;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * 0.05);

      const rx = 260 + Math.sin(t * 0.2) * 30;
      const ry = 80 + Math.sin(t * 0.25) * 12;

      const ringGrad = ctx.createLinearGradient(-rx, 0, rx, 0);
      ringGrad.addColorStop(0, `hsla(200, 80%, 70%, 0)`);
      ringGrad.addColorStop(0.35, `hsla(210, 80%, 78%, ${cfg.ringAlpha})`);
      ringGrad.addColorStop(0.5, `hsla(220, 90%, 82%, ${cfg.ringAlpha * 1.3})`);
      ringGrad.addColorStop(0.65, `hsla(210, 80%, 78%, ${cfg.ringAlpha})`);
      ringGrad.addColorStop(1, `hsla(200, 80%, 70%, 0)`);

      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.strokeStyle = ringGrad;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(0, 0, rx * 0.68, ry * 0.68, 0, 0, Math.PI * 2);
      ctx.strokeStyle = `hsla(220, 80%, 80%, ${cfg.ringAlpha * 0.5})`;
      ctx.lineWidth = 0.8;
      ctx.stroke();

      ctx.restore();

      animFrameRef.current = requestAnimationFrame(draw);
    }

    draw();

    const handleResize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W;
      canvas.height = H;
    };
    window.addEventListener("resize", handleResize);
    return () => {
      cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full z-0"
      style={{ display: "block" }}
    />
  );
}
