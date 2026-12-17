import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { ContactShadows, Edges, Html, Line, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { TechIcon } from "@/components/icons/TechIcon";
import type { LayerId } from "@/data/profile";
import type { Theme } from "@/hooks/use-theme";
import type { LayerItem } from "@/i18n/types";

/** Colours of the drawing, per theme. */
const PALETTE = {
  light: {
    slab: "#ffffff",
    slabOpacity: 0.82,
    edge: "#0e1a2b",
    glyph: "#dfe5ec",
    accent: "#14a394",
    accentEdge: "#0b6f66",
    guide: "#8f9db0",
    shadow: 0.32,
  },
  dark: {
    slab: "#17253c",
    slabOpacity: 0.88,
    edge: "#8fb0d0",
    glyph: "#24354f",
    accent: "#2dd4bf",
    accentEdge: "#99f6e4",
    guide: "#4a6079",
    shadow: 0.6,
  },
} as const;

type Colors = (typeof PALETTE)[Theme];

const SLAB = { w: 3.2, h: 0.16, d: 2.2 };
const GAP_OPEN = 1.08;
const GAP_CLOSED = 0.24;

type Spring = { x: number; v: number };
const step = (s: Spring, target: number, k: number, c: number, dt: number) => {
  s.v += (k * (target - s.x) - c * s.v) * dt;
  s.x += s.v * dt;
  return Math.abs(s.v) > 1e-4 || Math.abs(target - s.x) > 1e-4;
};

/** Small objects on top of each slab that say what the layer is. */
function Glyph({ id, c, active }: { id: LayerId; c: Colors; active: boolean }) {
  const edge = active ? c.accentEdge : c.edge;
  const top = SLAB.h / 2;
  const mat = <meshStandardMaterial color={c.glyph} roughness={0.8} />;

  if (id === "ui") {
    return (
      <group position={[0, top + 0.02, 0]}>
        <mesh>
          <boxGeometry args={[2.1, 0.04, 1.36]} />
          {mat}
          <Edges color={edge} />
        </mesh>
        <mesh position={[0, 0.03, -0.5]}>
          <boxGeometry args={[2.1, 0.02, 0.02]} />
          <meshBasicMaterial color={edge} />
        </mesh>
        {[-0.92, -0.8, -0.68].map((x) => (
          <mesh key={x} position={[x, 0.04, -0.58]}>
            <sphereGeometry args={[0.035, 12, 12]} />
            <meshBasicMaterial color={edge} />
          </mesh>
        ))}
      </group>
    );
  }
  if (id === "api") {
    return (
      <group position={[0, top, 0]}>
        {[-0.9, 0, 0.9].map((x) => (
          <mesh key={x} position={[x, 0.16, 0]}>
            <boxGeometry args={[0.5, 0.32, 0.5]} />
            {mat}
            <Edges color={edge} />
          </mesh>
        ))}
        <mesh position={[0, 0.16, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.03, 0.03, 1.8, 8]} />
          <meshBasicMaterial color={edge} />
        </mesh>
      </group>
    );
  }
  if (id === "data") {
    return (
      <group position={[0, top, 0]}>
        {[-0.85, 0, 0.85].map((x) => (
          <mesh key={x} position={[x, 0.2, 0]}>
            <cylinderGeometry args={[0.28, 0.28, 0.4, 28]} />
            {mat}
            <Edges color={edge} threshold={30} />
          </mesh>
        ))}
      </group>
    );
  }
  return (
    <group position={[0, top, 0]}>
      {[-0.8, 0, 0.8].flatMap((x) =>
        [-0.36, 0.36].map((z) => (
          <mesh key={`${x}${z}`} position={[x, 0.13, z]}>
            <boxGeometry args={[0.6, 0.26, 0.5]} />
            {mat}
            <Edges color={edge} />
          </mesh>
        )),
      )}
    </group>
  );
}

type StackProps = {
  theme: Theme;
  reduced: boolean;
  layers: LayerItem[];
  usedInPrefix: string;
  active: LayerId | null;
  onActive: (id: LayerId | null) => void;
  showLabels: boolean;
  onReady: () => void;
};

function Stack({
  theme,
  reduced,
  layers,
  usedInPrefix,
  active,
  onActive,
  showLabels,
  onReady,
}: StackProps) {
  const c = PALETTE[theme];
  const { size, camera, invalidate, gl } = useThree();
  const group = useRef<THREE.Group>(null);
  const slabRefs = useRef<(THREE.Group | null)[]>([]);
  const pointer = useRef({ x: 0, y: 0, active: false });
  const scrollRatio = useRef(0);
  const springs = useRef({
    gap: { x: reduced ? GAP_OPEN : GAP_CLOSED, v: 0 },
    ry: { x: 0, v: 0 },
    rx: { x: 0, v: 0 },
    lift: layers.map(() => ({ x: 0, v: 0 })),
  });
  const ready = useRef(false);

  useEffect(() => {
    const cam = camera as THREE.OrthographicCamera;
    const labelSpace = showLabels ? 300 : 0;
    cam.zoom = Math.max(40, Math.min((size.width - labelSpace) / 4.8, size.height / 6.6));
    const shift = labelSpace / 2 / cam.zoom;
    const right = new THREE.Vector3(1, 0, -1).normalize().multiplyScalar(shift);
    cam.position.set(10 + right.x, 8.2, 10 + right.z);
    cam.lookAt(right);
    cam.updateProjectionMatrix();
    invalidate();
  }, [camera, size, showLabels, invalidate]);

  useEffect(() => {
    invalidate();
  }, [theme, layers, usedInPrefix, active, invalidate]);

  useEffect(() => {
    if (reduced) return;
    const el = gl.domElement;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const inside = e.clientY >= r.top - 80 && e.clientY <= r.bottom + 80;
      pointer.current.active = inside;
      if (inside) {
        pointer.current.x = THREE.MathUtils.clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1);
        pointer.current.y = THREE.MathUtils.clamp(((e.clientY - r.top) / r.height) * 2 - 1, -1, 1);
      }
      invalidate();
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    const onScroll = () => {
      const h = Math.max(window.innerHeight, 600);
      const next = THREE.MathUtils.clamp(window.scrollY / h, 0, 1);
      if (Math.abs(next - scrollRatio.current) > 0.002) {
        scrollRatio.current = next;
        invalidate();
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, [gl, invalidate, reduced]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 1 / 30);
    const s = springs.current;
    const p = pointer.current;
    const sr = reduced ? 0 : scrollRatio.current;
    let moving = step(s.gap, GAP_OPEN - sr * 0.3, 22, 8, dt);
    moving = step(s.ry, (p.active ? p.x * 0.2 : 0) + sr * 0.18, 40, 10, dt) || moving;
    moving = step(s.rx, (p.active ? p.y * 0.07 : 0) + sr * 0.05, 40, 10, dt) || moving;
    layers.forEach((l, i) => {
      moving = step(s.lift[i], active === l.id ? 0.16 : 0, 60, 12, dt) || moving;
      const g = slabRefs.current[i];
      if (g) g.position.y = ((layers.length - 1) / 2 - i) * s.gap.x + s.lift[i].x;
    });
    if (group.current) {
      group.current.rotation.y = s.ry.x;
      group.current.rotation.x = s.rx.x;
    }
    if (moving) invalidate();
    if (!ready.current) {
      ready.current = true;
      requestAnimationFrame(onReady);
    }
  });

  const guides = useMemo(() => {
    const top = ((layers.length - 1) / 2) * GAP_OPEN + 0.3;
    const x = SLAB.w / 2;
    const z = SLAB.d / 2;
    return [
      [x, z],
      [-x, z],
      [x, -z],
      [-x, -z],
    ].map(([gx, gz]) => [new THREE.Vector3(gx, -top, gz), new THREE.Vector3(gx, top, gz)]);
  }, [layers.length]);

  const over = (id: LayerId) => (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    document.body.style.cursor = "pointer";
    onActive(id);
  };
  const out = () => {
    document.body.style.cursor = "";
    onActive(null);
  };

  return (
    <>
      <group ref={group}>
        {guides.map((pts, i) => (
          <Line
            key={i}
            points={pts}
            color={c.guide}
            lineWidth={1}
            dashed
            dashSize={0.08}
            gapSize={0.08}
          />
        ))}
        {layers.map((l, i) => {
          const isActive = active === l.id;
          const dim = active !== null && !isActive;
          return (
            <group
              key={l.id}
              ref={(el) => {
                slabRefs.current[i] = el;
              }}
            >
              <RoundedBox
                args={[SLAB.w, SLAB.h, SLAB.d]}
                radius={0.05}
                smoothness={3}
                onPointerOver={over(l.id)}
                onPointerOut={out}
              >
                <meshStandardMaterial
                  color={isActive ? c.accent : c.slab}
                  transparent
                  opacity={dim ? c.slabOpacity * 0.55 : isActive ? 0.95 : c.slabOpacity}
                  roughness={0.55}
                />
                <Edges color={isActive ? c.accentEdge : c.edge} threshold={20} />
              </RoundedBox>
              <Glyph id={l.id} c={c} active={isActive} />
              {showLabels ? (
                <Html position={[SLAB.w / 2, 0, -SLAB.d / 2]} zIndexRange={[20, 0]}>
                  <button
                    type="button"
                    className={`group flex -translate-y-1/2 items-center text-left ${dim ? "opacity-55" : ""}`}
                    style={{ transition: "opacity .25s ease" }}
                    onMouseEnter={() => onActive(l.id)}
                    onMouseLeave={() => onActive(null)}
                    onFocus={() => onActive(l.id)}
                    onBlur={() => onActive(null)}
                    aria-describedby={`layer-${l.id}-used`}
                  >
                    <span
                      aria-hidden="true"
                      className="block h-px w-12 shrink-0"
                      style={{ background: isActive ? "var(--accent)" : "var(--line-strong)" }}
                    />
                    <span
                      className="block w-[248px] rounded-[10px] border px-3.5 py-2.5 shadow-[var(--shadow)] backdrop-blur-sm"
                      style={{
                        background: "color-mix(in srgb, var(--surface) 88%, transparent)",
                        borderColor: isActive ? "var(--accent)" : "var(--line)",
                      }}
                    >
                      <span className="flex items-center justify-between gap-2">
                        <span className="font-display block text-[15px] font-semibold text-[var(--ink)]">
                          {l.name}
                        </span>
                        <span aria-hidden="true" className="flex shrink-0 items-center gap-1.5">
                          {l.tech.split(", ").map((techName) => (
                            <TechIcon
                              key={techName}
                              name={techName}
                              className="h-[13.5px] w-[13.5px] shrink-0"
                            />
                          ))}
                        </span>
                      </span>
                      <span className="mt-0.5 block text-[13px] leading-snug text-[var(--ink-2)]">
                        {l.tech}
                      </span>
                      <span
                        id={`layer-${l.id}-used`}
                        className={`block overflow-hidden text-[13px] font-medium leading-snug text-[var(--accent)] transition-[max-height,margin] duration-300 ${
                          isActive ? "mt-1.5 max-h-16" : "max-h-0"
                        }`}
                      >
                        {usedInPrefix}: {l.usedIn.join(", ")}
                      </span>
                    </span>
                  </button>
                </Html>
              ) : null}
            </group>
          );
        })}
      </group>
      <ContactShadows
        position={[0, -((layers.length - 1) / 2) * GAP_OPEN - 0.45, 0]}
        opacity={c.shadow}
        scale={9}
        blur={2.6}
        far={4}
        frames={1}
        color={theme === "dark" ? "#000000" : "#0e1a2b"}
      />
    </>
  );
}

export default function StackScene(props: StackProps) {
  return (
    <Canvas
      orthographic
      frameloop="demand"
      flat
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      camera={{ position: [10, 8.2, 10], zoom: 100, near: 0.1, far: 100 }}
      onCreated={({ camera, gl }) => {
        camera.lookAt(0, 0, 0);
        gl.domElement.setAttribute("aria-hidden", "true");
      }}
      style={{ position: "absolute", inset: 0 }}
    >
      <ambientLight intensity={1.1} />
      <directionalLight position={[6, 10, 4]} intensity={1.3} />
      <directionalLight position={[-6, 4, -2]} intensity={0.35} />
      <Stack {...props} />
    </Canvas>
  );
}
