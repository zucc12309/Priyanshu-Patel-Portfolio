"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { work } from "@/lib/data";
const chapters = [
  [
    "Bengaluru, India",
    `${work.title} at ${work.company}`,
    "I turn insurance requirements into shipped features. Outside work, I design and build my own products with AI.",
    "Priyanshu",
    "Patel",
    "Overview",
  ],
  [
    "2023 · MANIT Bhopal",
    "Deep learning intern",
    "I trained a neural network to classify medical images. Preparing the data and evaluating predictions taught me to ask where a model gets things wrong.",
    "Learning",
    "patterns",
    "MANIT",
  ],
  [
    "2024 · BHEL",
    "Finance & accounting intern",
    "I reconciled invoices in Oracle ERP and built Excel dashboards for billing cycles and overdue work. Reporting accuracy improved by about 15%.",
    "Following",
    "money",
    "BHEL",
  ],
  [
    "2025 · MPSTME Mumbai",
    "MBA in Finance + B.Tech in CSE",
    "I brought business cases and software design together. I graduated with a 3.56/4 GPA after reaching the EY Young Leaders case competition final.",
    "Two",
    "degrees",
    "Education",
  ],
  [
    `${work.period} · ${work.company}`,
    work.title,
    `${work.joined} I translate policy rules into API requirements and test cases. Our team reduced post-release defects by 40%.`,
    "Testing",
    "rules",
    "Digit",
  ],
  [
    "Independent products",
    "AI & consumer products",
    "I built RideCompare to check estimates against actual fares. In Memory Router I explore a related question: which information should influence an AI response?",
    "Building",
    "products",
    "Products",
  ],
];
export function Monogram() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const track = useRef<HTMLElement>(null);
  const start = useRef(0);
  const progress = useRef(0);
  useEffect(() => {
    function sync() {
      const root = track.current;
      if (!root) return;
      const y = Math.min(
        chapters.length - 1,
        Math.max(
          0,
          (-root.getBoundingClientRect().top /
            (root.offsetHeight - root.children[0].clientHeight)) *
            (chapters.length - 1),
        ),
      );
      progress.current = y;
      setIndex(Math.round(y));
    }
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, []);
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let closed = false;
    let dispose: (() => void) | undefined;
    async function init() {
      const [T, { RoomEnvironment }, { RoundedBoxGeometry }] =
        await Promise.all([
          import("three"),
          import("three/examples/jsm/environments/RoomEnvironment.js"),
          import("three/examples/jsm/geometries/RoundedBoxGeometry.js"),
        ]);
      const el = canvas.current;
      if (!el || closed) return;
      const renderer = new T.WebGLRenderer({
        canvas: el,
        alpha: true,
        antialias: true,
      });
      renderer.toneMapping = T.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 0.85;
      renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
      const scene = new T.Scene(),
        camera = new T.OrthographicCamera(-4, 4, 4, -4, 0.1, 50);
      camera.position.z = 14;
      const room = new RoomEnvironment(),
        generator = new T.PMREMGenerator(renderer),
        env = generator.fromScene(room);
      scene.environment = env.texture;
      scene.environmentIntensity = 1.02;
      const light = new T.DirectionalLight(0xffe5ce, 1.6);
      light.position.set(4, 6, 5);
      scene.add(light);
      const geo = new RoundedBoxGeometry(3.45, 0.104, 2.35, 4, 0.05);
      const copper = new T.MeshStandardMaterial({
        color: 0xcd7446,
        metalness: 0.93,
        roughness: 0.18,
      });
      const chrome = new T.MeshStandardMaterial({
        color: 0xeef3ff,
        metalness: 1,
        roughness: 0.16,
      });
      const group = new T.Group();
      scene.add(group);
      const fins = Array.from({ length: 31 }, (_, i) => {
        const plate = new T.Mesh(geo, i === 15 ? chrome : copper);
        plate.position.y = (i - 15) * 0.146;
        group.add(plate);
        return plate;
      });
      const texture = new T.TextureLoader().load(
        "/projects/ridecompare/compare-v5-cab.png",
        () => {
          if (!closed) draw(performance.now());
        },
      );
      texture.colorSpace = T.SRGBColorSpace;
      const display = new T.Mesh(
        new T.PlaneGeometry(2.22, 4.81),
        new T.MeshBasicMaterial({ map: texture, transparent: true }),
      );
      display.rotation.x = -Math.PI / 2;
      display.position.y = 0.34;
      group.add(display);
      const wirePoints: number[] = [];
      for (let i = 0; i < 31; i++) {
        for (const j of [i + 1, i + 6]) {
          if (i % 5 === 4 || j >= 31) continue;
          for (const k of [i, j]) wirePoints.push(...pose(1, k).slice(0, 3));
        }
      }
      const wires = new T.LineSegments(
        new T.BufferGeometry().setAttribute(
          "position",
          new T.Float32BufferAttribute(wirePoints, 3),
        ),
        new T.LineBasicMaterial({ color: 0xf59e71, transparent: true }),
      );
      group.add(wires);
      const motion = matchMedia("(prefers-reduced-motion: reduce)");
      // Each slice becomes a network node, ledger bar, book page, shield band or phone layer.
      function pose(stage: number, i: number) {
        const u = (i - 15) / 15;
        switch (stage) {
          case 1: {
            const col = i % 5;
            return [
              (col - 2) * 1.15,
              (Math.floor(i / 5) - (col === 0 ? 3 : 2.5)) * 0.79,
              Math.sin(i) * 0.4,
              0.16,
              5,
              0.23,
              0,
              0,
            ];
          }
          case 2: {
            const col = Math.min(4, Math.floor(i / 6));
            return [
              (col - 2) * 1.0,
              -1.95 + (i - col * 6 + 0.5) * (0.21 + col * 0.095),
              0,
              0.2,
              1.75 + col * 0.88,
              0.8,
              0,
              0,
            ];
          }
          case 3:
            return [u * 1.8, -0.5 + Math.abs(u), 0, 0.53, 1, 1.65, 0, u * 0.9];
          case 4:
            return [
              0,
              u * 2.28,
              0,
              1.12 * Math.sqrt(Math.max(0.02, 1 - Math.pow((1 - u) / 2, 3))),
              1.35,
              0.18,
              0,
              0,
            ];
          case 5:
            return [0, u * 0.32, 0, 0.74, 0.2, 2.1, 0, 0];
          default: {
            const angle = (i * Math.PI * 2) / 31 + phase * 0.32;
            return [
              1.94 * Math.cos(angle),
              1.94 * Math.sin(angle),
              0.48 * Math.sin(angle * 2 + phase),
              0.59,
              1.18,
              0.65,
              angle * 0.5 + phase * 0.45,
              angle,
            ];
          }
        }
      }
      let x = 0,
        y = 0,
        turn = 0,
        phase = 0,
        frame = 0,
        last = 0;
      function draw(time: number) {
        const dt = Math.min(0.05, (time - last) / 1000);
        last = time;
        if (!motion.matches) phase += dt * 0.5;
        turn = motion.matches ? Math.round(progress.current) : progress.current;
        const a = Math.floor(turn),
          b = Math.min(5, a + 1);
        const mix = T.MathUtils.smoothstep(turn - a, 0.12, 0.88);
        const lerp = (v: number, w: number) => v + (w - v) * mix;
        display.material.opacity = T.MathUtils.smoothstep(turn, 4.74, 4.93);
        display.visible = display.material.opacity > 0;
        wires.material.opacity =
          0.65 * (1 - T.MathUtils.smoothstep(Math.abs(turn - 1), 0.12, 0.31));
        wires.visible = wires.material.opacity > 0;
        const spins = [-0.62, 0, 0, 0, -0.1, -0.24];
        group.rotation.set(
          0.32 +
            0.07 * Math.sin(phase) +
            y +
            lerp(a === 5 ? 1 : 0, b === 5 ? 1 : 0),
          0.24 + 0.14 * Math.cos(phase) + x,
          lerp(spins[a], spins[b]),
        );
        fins.forEach((plate, i) => {
          const from = pose(a, i),
            to = pose(b, i);
          const [px, py, pz, sx, sy, sz, ry, rz] = from.map((v, j) =>
            lerp(v, to[j]),
          );
          plate.position.set(px, py, pz);
          plate.scale.set(sx, sy, sz);
          plate.rotation.set(0, ry, rz, "ZYX");
        });
        renderer.render(scene, camera);
      }
      function animate(time: number) {
        draw(time);
        frame = requestAnimationFrame(animate);
      }
      const observer = new ResizeObserver(() => {
        const w = el!.clientWidth,
          h = el!.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        const v = Math.max(3.46, (3.25 * h) / w);
        camera.top = v;
        camera.bottom = -v;
        camera.left = (-v * w) / h;
        camera.right = -camera.left;
        camera.updateProjectionMatrix();
        draw(performance.now());
      });
      const move = (e: PointerEvent) => {
        if (!motion.matches) {
          x = (e.clientX / innerWidth - 0.5) * 0.8;
          y = (e.clientY / innerHeight - 0.5) * 0.4;
        }
      };
      const update = () => {
        if (motion.matches) draw(performance.now());
      };
      const visibility = new IntersectionObserver(([entry]) => {
        cancelAnimationFrame(frame);
        if (entry.isIntersecting && !motion.matches) animate(performance.now());
        else update();
      });
      observer.observe(el);
      visibility.observe(el);
      window.addEventListener("pointermove", move);
      window.addEventListener("scroll", update);
      setReady(true);
      dispose = () => {
        cancelAnimationFrame(frame);
        observer.disconnect();
        visibility.disconnect();
        window.removeEventListener("pointermove", move);
        window.removeEventListener("scroll", update);
        texture.dispose();
        display.geometry.dispose();
        display.material.dispose();
        wires.geometry.dispose();
        wires.material.dispose();
        geo.dispose();
        copper.dispose();
        chrome.dispose();
        env.dispose();
        generator.dispose();
        room.dispose();
        renderer.dispose();
      };
    }
    init().catch(() => setReady(false));
    return () => {
      closed = true;
      dispose?.();
    };
  }, []);

  function jump(i: number) {
    const root = track.current!;
    window.scrollTo({
      top:
        scrollY +
        root.getBoundingClientRect().top +
        ((root.offsetHeight - root.children[0].clientHeight) * i) /
          (chapters.length - 1) +
        1,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  const [date, role, copy, title, accent] = chapters[index];
  return (
    <section className="journey" ref={track} aria-label="Professional journey">
      <div className="intro">
        <h1 className="sr-only">Priyanshu Patel</h1>

        <div
          className="sculpt"
          aria-hidden
          onPointerDown={(e) => {
            start.current = e.clientX;
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerUp={(e) => {
            if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
            const dx = start.current - e.clientX;
            if (Math.abs(dx) > 40)
              jump(Math.max(0, Math.min(5, index + Math.sign(dx))));
          }}
        >
          {!ready && <span>PP</span>}
          <canvas ref={canvas} />
        </div>
        <div className="intro-copy" key={role}>
          <small>{date}</small>
          <div className="chapter-title">
            {title} <em>{accent}</em>
          </div>
          <h2>{role}</h2>
          <p>{copy}</p>
          <a
            className="action"
            href={index === 4 ? "/experience" : "#projects"}
          >
            {index === 4 ? "Read my experience" : "Explore my work"}
            <ArrowUpRight size={18} />
          </a>
        </div>
        <div className="journey-nav" aria-label="Journey chapters">
          {chapters.map((c, i) => (
            <button
              key={c[5]}
              aria-current={index === i ? "step" : undefined}
              onClick={() => jump(i)}
            >
              <span />
              {c[5]}
            </button>
          ))}
        </div>
        <button
          className="next-stage"
          aria-label={index === 5 ? "Go to projects" : "Next chapter"}
          onClick={() =>
            index === 5
              ? document.getElementById("projects")?.scrollIntoView()
              : jump(index + 1)
          }
        >
          <ArrowDown />
        </button>
      </div>
    </section>
  );
}
