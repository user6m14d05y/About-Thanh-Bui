import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { ContactShadows, Edges, Line, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { LayerId } from "@/data/profile";
import type { Theme } from "@/hooks/use-theme";
import type { LayerItem } from "@/i18n/types";

const PALETTE = {
  light: {
    slab: "#ffffff",
    slabOpacity: 0.9,
    edge: "#101826",
    glyph: "#e2e8f0",
    accent: "#0f8a7c",
    accentEdge: "#084c44",
    guide: "#94a3b8",
    shadow: 0.28,
  },
  dark: {
    slab: "#172336",
    slabOpacity: 0.92,
    edge: "#93adc8",
    glyph: "#23344e",
    accent: "#2dd4bf",
    accentEdge: "#ccfbf1",
    guide: "#475e7a",
    shadow: 0.58,
  },
} as const;

type Colors = (typeof PALETTE)[Theme];

const SLAB = { w: 3.3, h: 0.16, d: 2.25 };
const GAP_OPEN = 1.04;
const GAP_CLOSED = 0.26;

type Spring = { x: number; v: number };
const step = (s: Spring, target: number, k: number, c: number, dt: number) => {
  s.v += (k * (target - s.x) - c * s.v) * dt;
  s.x += s.v * dt;
  return Math.abs(s.v) > 1e-4 || Math.abs(target - s.x) > 1e-4;
};

function Glyph({ id, c, active }: { id: LayerId; c: Colors; active: boolean }) {
  const edge = active ? c.accentEdge : c.edge;
  const top = SLAB.h / 2;
  const mat = <meshStandardMaterial color={c.glyph} roughness={0.78} />;

  if (id === "ui") {
    return (
      <group position={[0, top + 0.02, 0]}>
        <mesh>
          <boxGeometry args={[2.16, 0.04, 1.4]} />
          {mat}
          <Edges color={edge} />
        </mesh>
        <mesh position={[0, 0.03, -0.52]}>
          <boxGeometry args={[2.16, 0.02, 0.02]} />
          <meshBasicMaterial color={edge} />
        </mesh>
        {[-0.94, -0.82, -0.7].map((x) => (
          <mesh key={x} position={[x, 0.04, -0.6]}>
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
        {[-0.92, 0, 0.92].map((x) => (
          <mesh key={x} position={[x, 0.16, 0]}>
            <boxGeometry args={[0.52, 0.32, 0.52]} />
            {mat}
            <Edges color={edge} />
          </mesh>
        ))}
        <mesh position={[0, 0.16, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.03, 0.03, 1.84, 8]} />
          <meshBasicMaterial color={edge} />
        </mesh>
      </group>
    );
  }
  if (id === "data") {
    return (
      <group position={[0, top, 0]}>
        {[-0.86, 0, 0.86].map((x) => (
          <mesh key={x} position={[x, 0.2, 0]}>
            <cylinderGeometry args={[0.29, 0.29, 0.4, 28]} />
            {mat}
            <Edges color={edge} threshold={30} />
          </mesh>
        ))}
      </group>
    );
  }
  return (
    <group position={[0, top, 0]}>
      {[-0.82, 0, 0.82].flatMap((x) =>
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

export type StackProps = {
  theme: Theme;
  reduced: boolean;
  layers: LayerItem[];
  active: LayerId | null;
  onActive: (id: LayerId | null) => void;
  onToggle: (id: LayerId) => void;
  onReady: () => void;
};

function Stack({ theme, reduced, layers, active, onActive, onToggle, onReady }: StackProps) {
  const c = PALETTE[theme];
  const { size, camera, invalidate, gl } = useThree();
  const group = useRef<THREE.Group>(null);
  const slabRefs = useRef<(THREE.Group | null)[]>([]);
  const pointer = useRef({ x: 0, y: 0, active: false });
  const springs = useRef({
    gap: { x: reduced ? GAP_OPEN : GAP_CLOSED, v: 0 },
    ry: { x: 0, v: 0 },
    rx: { x: 0, v: 0 },
    lift: layers.map(() => ({ x: 0, v: 0 })),
  });
  const ready = useRef(false);

  useEffect(() => {
    const cam = camera as THREE.OrthographicCamera;
    cam.zoom = Math.max(42, Math.min(size.width / 5.1, size.height / 5.3));
    cam.position.set(10, 8.1, 10);
    cam.lookAt(0, 0, 0);
    cam.updateProjectionMatrix();
    invalidate();
  }, [camera, size, invalidate]);

  useEffect(() => {
    invalidate();
  }, [theme, layers, active, invalidate]);

  useEffect(() => {
    if (reduced) return;
    const el = gl.domElement;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const inside =
        e.clientX >= r.left - 40 &&
        e.clientX <= r.right + 40 &&
        e.clientY >= r.top - 40 &&
        e.clientY <= r.bottom + 40;
      pointer.current.active = inside;
      if (inside) {
        pointer.current.x = THREE.MathUtils.clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1);
        pointer.current.y = THREE.MathUtils.clamp(((e.clientY - r.top) / r.height) * 2 - 1, -1, 1);
      }
      invalidate();
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
    };
  }, [gl, invalidate, reduced]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 1 / 30);
    const s = springs.current;
    const p = pointer.current;
    let moving = step(s.gap, GAP_OPEN, 24, 8.5, dt);
    moving = step(s.ry, p.active && !reduced ? p.x * 0.22 : 0, 42, 10, dt) || moving;
    moving = step(s.rx, p.active && !reduced ? p.y * 0.08 : 0, 42, 10, dt) || moving;
    layers.forEach((l, i) => {
      moving = step(s.lift[i], active === l.id ? 0.18 : 0, 64, 12, dt) || moving;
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
    const top = ((layers.length - 1) / 2) * GAP_OPEN + 0.28;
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
  const click = (id: LayerId) => (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    onToggle(id);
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
                onClick={click(l.id)}
              >
                <meshStandardMaterial
                  color={isActive ? c.accent : c.slab}
                  transparent
                  opacity={dim ? c.slabOpacity * 0.52 : isActive ? 0.96 : c.slabOpacity}
                  roughness={0.55}
                />
                <Edges color={isActive ? c.accentEdge : c.edge} threshold={20} />
              </RoundedBox>
              <Glyph id={l.id} c={c} active={isActive} />
            </group>
          );
        })}
      </group>
      <ContactShadows
        position={[0, -((layers.length - 1) / 2) * GAP_OPEN - 0.44, 0]}
        opacity={c.shadow}
        scale={8.8}
        blur={2.5}
        far={4}
        frames={1}
        color={theme === "dark" ? "#000000" : "#101826"}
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
      camera={{ position: [10, 8.1, 10], zoom: 100, near: 0.1, far: 100 }}
      onCreated={({ camera, gl }) => {
        camera.lookAt(0, 0, 0);
        gl.domElement.setAttribute("aria-hidden", "true");
      }}
      style={{ position: "absolute", inset: 0 }}
    >
      <ambientLight intensity={1.15} />
      <directionalLight position={[6, 10, 4]} intensity={1.3} />
      <directionalLight position={[-6, 4, -2]} intensity={0.35} />
      <Stack {...props} />
    </Canvas>
  );
}
