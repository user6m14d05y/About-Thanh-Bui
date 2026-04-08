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

    const STAR_COUNT = 380;
    const PARTICLE_COUNT = 60;
    const FOV = 320;

    const stars: Star[] = Array.from({ length: STAR_COUNT }, () => ({
      x: (Math.random() - 0.5) * W * 3,
      y: (Math.random() - 0.5) * H * 3,
      z: Math.random() * 1400,
    }));

    const particles: Particle[] = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: (Math.random() - 0.5) * W * 2,
      y: (Math.random() - 0.5) * H * 2,
      z: Math.random() * 900 + 200,
      radius: 60 + Math.random() * 100,
      hue: 200 + Math.random() * 40,
    }));

    let t = 0;

    // Much gentler phase configs — slow drift, soft glows
    const phaseConfig = [
      { speed: 0.55, hueShift: 0,  nebulaAlpha: 0.07, ringAlpha: 0.12, bg: [2, 8, 20] },
      { speed: 0.3,  hueShift: 10, nebulaAlpha: 0.10, ringAlpha: 0.09, bg: [2, 9, 22] },
      { speed: 0.18, hueShift: 20, nebulaAlpha: 0.12, ringAlpha: 0.07, bg: [3, 9, 23] },
      { speed: 0.10, hueShift: 30, nebulaAlpha: 0.08, ringAlpha: 0.05, bg: [1, 6, 18] },
    ];

    function lerp(a: number, b: number, t: number) {
      return a + (b - a) * t;
    }

    function project(x: number, y: number, z: number) {
      const scale = FOV / z;
      return { sx: x * scale + W / 2, sy: y * scale + H / 2, scale };
    }

    function draw() {
      t += 0.006;

      const target = phaseRef.current;
      smoothPhaseRef.current = lerp(smoothPhaseRef.current, target, 0.018);
      const sp = smoothPhaseRef.current;

      const pFloor = Math.min(Math.floor(sp), phaseConfig.length - 1);
      const pCeil  = Math.min(pFloor + 1, phaseConfig.length - 1);
      const pFrac  = sp - pFloor;

      const cfg = {
        speed:       lerp(phaseConfig[pFloor].speed,       phaseConfig[pCeil].speed,       pFrac),
        hueShift:    lerp(phaseConfig[pFloor].hueShift,    phaseConfig[pCeil].hueShift,    pFrac),
        nebulaAlpha: lerp(phaseConfig[pFloor].nebulaAlpha, phaseConfig[pCeil].nebulaAlpha, pFrac),
        ringAlpha:   lerp(phaseConfig[pFloor].ringAlpha,   phaseConfig[pCeil].ringAlpha,   pFrac),
        bg: phaseConfig[pFloor].bg.map((v, i) =>
          Math.round(lerp(v, phaseConfig[pCeil].bg[i], pFrac))
        ),
      };

      // Solid dark background — no harsh contrast
      ctx.fillStyle = `rgb(${cfg.bg[0]}, ${cfg.bg[1]}, ${cfg.bg[2]})`;
      ctx.fillRect(0, 0, W, H);

      // Soft nebula clouds — very gentle, low alpha
      for (const p of particles) {
        p.z -= cfg.speed * 0.08;
        if (p.z <= 0) {
          p.z = 1000;
          p.x = (Math.random() - 0.5) * W * 2;
          p.y = (Math.random() - 0.5) * H * 2;
        }
        const { sx, sy, scale } = project(p.x, p.y, p.z);
        if (sx < -200 || sx > W + 200 || sy < -200 || sy > H + 200) continue;

        const r = p.radius * scale * 5;
        const alpha = Math.min(cfg.nebulaAlpha, scale * 0.06);
        const hue = p.hue + cfg.hueShift;

        const grad = ctx.createRadialGradient(sx, sy, 0, sx, sy, r);
        grad.addColorStop(0, `hsla(${hue}, 60%, 45%, ${alpha})`);
        grad.addColorStop(1, `hsla(${hue}, 50%, 25%, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Stars — small, dim, no harsh trails
      for (const star of stars) {
        star.z -= cfg.speed;
        if (star.z <= 1) {
          star.z = 1400;
          star.x = (Math.random() - 0.5) * W * 3;
          star.y = (Math.random() - 0.5) * H * 3;
        }

        const { sx, sy, scale } = project(star.x, star.y, star.z);
        if (sx < 0 || sx > W || sy < 0 || sy > H) continue;

        const size = Math.max(0.3, scale * 1.3);
        // Soft brightness — never too bright
        const brightness = Math.min(0.7, scale * 0.9);

        // Very subtle trail — only at moderate speed, very faint
        if (cfg.speed > 0.25) {
          const prev = project(star.x, star.y, star.z + cfg.speed * 6);
          const trailAlpha = Math.min(0.18, brightness * (cfg.speed / 1.5) * 0.3);
          if (trailAlpha > 0.01) {
            ctx.beginPath();
            ctx.moveTo(prev.sx, prev.sy);
            ctx.lineTo(sx, sy);
            ctx.strokeStyle = `hsla(215, 60%, 80%, ${trailAlpha})`;
            ctx.lineWidth = size * 0.5;
            ctx.stroke();
          }
        }

        // Star dot — soft blue-white, low opacity
        ctx.beginPath();
        ctx.arc(sx, sy, size, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(215, 50%, 90%, ${brightness * 0.75})`;
        ctx.fill();
      }

      // Subtle rotating ring — barely visible
      const cx = W / 2 + Math.sin(t * 0.3) * 40;
      const cy = H / 2 + Math.cos(t * 0.25) * 25;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * 0.04);

      const rx = 240 + Math.sin(t * 0.18) * 20;
      const ry = 70  + Math.sin(t * 0.22) * 10;

      const ringGrad = ctx.createLinearGradient(-rx, 0, rx, 0);
      ringGrad.addColorStop(0,    `hsla(210, 70%, 70%, 0)`);
      ringGrad.addColorStop(0.3,  `hsla(215, 70%, 72%, ${cfg.ringAlpha * 0.6})`);
      ringGrad.addColorStop(0.5,  `hsla(220, 70%, 75%, ${cfg.ringAlpha})`);
      ringGrad.addColorStop(0.7,  `hsla(215, 70%, 72%, ${cfg.ringAlpha * 0.6})`);
      ringGrad.addColorStop(1,    `hsla(210, 70%, 70%, 0)`);

      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.strokeStyle = ringGrad;
      ctx.lineWidth = 1;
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
