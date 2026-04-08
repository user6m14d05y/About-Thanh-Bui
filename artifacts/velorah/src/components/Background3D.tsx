import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  z: number;
  prevX: number;
  prevY: number;
}

interface Particle {
  x: number;
  y: number;
  z: number;
  radius: number;
  hue: number;
}

export default function Background3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animFrameRef = useRef<number>(0);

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
    const PARTICLE_COUNT = 80;
    const SPEED = 0.6;
    const FOV = 300;

    // Stars (warp-speed tunnel effect)
    const stars: Star[] = Array.from({ length: STAR_COUNT }, () => ({
      x: (Math.random() - 0.5) * W * 3,
      y: (Math.random() - 0.5) * H * 3,
      z: Math.random() * 1200,
      prevX: 0,
      prevY: 0,
    }));

    // Nebula particles (floating colored glows)
    const particles: Particle[] = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: (Math.random() - 0.5) * W * 2,
      y: (Math.random() - 0.5) * H * 2,
      z: Math.random() * 800 + 100,
      radius: 40 + Math.random() * 80,
      hue: 190 + Math.random() * 60,
    }));

    let t = 0;

    function project(x: number, y: number, z: number) {
      const scale = FOV / z;
      return {
        sx: x * scale + W / 2,
        sy: y * scale + H / 2,
        scale,
      };
    }

    function draw() {
      t += 0.008;

      // Deep space background
      ctx.fillStyle = `hsl(201, 100%, 6%)`;
      ctx.fillRect(0, 0, W, H);

      // --- Nebula glow clouds ---
      for (const p of particles) {
        p.z -= SPEED * 0.3;
        if (p.z <= 0) {
          p.z = 900;
          p.x = (Math.random() - 0.5) * W * 2;
          p.y = (Math.random() - 0.5) * H * 2;
        }

        const { sx, sy, scale } = project(p.x, p.y, p.z);
        const r = p.radius * scale * 4;
        const alpha = Math.min(0.12, scale * 0.08);

        const grad = ctx.createRadialGradient(sx, sy, 0, sx, sy, r);
        grad.addColorStop(0, `hsla(${p.hue}, 80%, 55%, ${alpha})`);
        grad.addColorStop(1, `hsla(${p.hue}, 70%, 30%, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // --- Stars (3D depth with trail lines) ---
      for (const star of stars) {
        const prev = project(star.x, star.y, star.z + SPEED * 8);
        star.z -= SPEED * 3;

        if (star.z <= 1) {
          star.z = 1200;
          star.x = (Math.random() - 0.5) * W * 3;
          star.y = (Math.random() - 0.5) * H * 3;
        }

        const { sx, sy, scale } = project(star.x, star.y, star.z);
        const size = Math.max(0.4, scale * 1.8);
        const brightness = Math.min(1, scale * 1.2);

        // Draw trail
        ctx.beginPath();
        ctx.moveTo(prev.sx, prev.sy);
        ctx.lineTo(sx, sy);
        ctx.strokeStyle = `hsla(210, 80%, 90%, ${brightness * 0.6})`;
        ctx.lineWidth = size * 0.7;
        ctx.stroke();

        // Draw star dot
        ctx.beginPath();
        ctx.arc(sx, sy, size, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(210, 70%, 95%, ${brightness})`;
        ctx.fill();
      }

      // --- Slow rotating ring outline ---
      const cx = W / 2 + Math.sin(t * 0.4) * 60;
      const cy = H / 2 + Math.cos(t * 0.3) * 40;
      const ringRx = 280 + Math.sin(t * 0.2) * 30;
      const ringRy = 90 + Math.sin(t * 0.25) * 15;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * 0.06);

      const ringGrad = ctx.createLinearGradient(-ringRx, 0, ringRx, 0);
      ringGrad.addColorStop(0, "hsla(200, 80%, 70%, 0)");
      ringGrad.addColorStop(0.3, "hsla(210, 80%, 75%, 0.18)");
      ringGrad.addColorStop(0.5, "hsla(220, 90%, 80%, 0.28)");
      ringGrad.addColorStop(0.7, "hsla(210, 80%, 75%, 0.18)");
      ringGrad.addColorStop(1, "hsla(200, 80%, 70%, 0)");

      ctx.beginPath();
      ctx.ellipse(0, 0, ringRx, ringRy, 0, 0, Math.PI * 2);
      ctx.strokeStyle = ringGrad;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Inner ring
      ctx.beginPath();
      ctx.ellipse(0, 0, ringRx * 0.7, ringRy * 0.7, 0, 0, Math.PI * 2);
      ctx.strokeStyle = "hsla(220, 80%, 80%, 0.10)";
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
      className="absolute inset-0 w-full h-full z-0"
      style={{ display: "block" }}
    />
  );
}
