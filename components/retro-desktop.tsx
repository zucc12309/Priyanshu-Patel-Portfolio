"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import {
  ChevronRight, CloudRain, Minus, Moon, Pause, Play, RotateCcw, Square,
  Sun, Sunset, X, type LucideIcon,
} from "lucide-react";

const skies = { Sunset, Night: Moon, Rain: CloudRain, Day: Sun };
export type SceneName = keyof typeof skies;

const Layout = createContext<{
  reset: number;
  front: string;
  movable: boolean;
  activate: (id: string) => void;
}>({ reset: 0, front: "", movable: false, activate: () => {} });

export function DesktopScene({ children, scene, setScene, paused, setPaused }: {
  children: ReactNode;
  scene: SceneName;
  setScene: (scene: SceneName) => void;
  paused: boolean;
  setPaused: (paused: boolean) => void;
}) {
  const [reset, setReset] = useState(0);
  const [front, activate] = useState("");
  const [movable, setMovable] = useState(false);
  const sky = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const resize = () => {
      setMovable(window.innerWidth > 980 && window.innerHeight > 670);
      setReset(n => n + 1);
    };
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  return (
    <div className="retro-workspace" data-scene={scene} data-still={paused}
      onPointerMove={e => {
        if (!sky.current || paused || e.pointerType !== "mouse" || e.buttons ||
          window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const x = (e.clientX / window.innerWidth - 0.5) * 16;
        const y = (e.clientY / window.innerHeight - 0.5) * 12;
        sky.current.style.transform = "translate3d(" + x + "px," + y + "px,0)";
      }}
      onPointerLeave={() => { if (sky.current) sky.current.style.transform = ""; }}>
      <div className="sky-backdrop" aria-hidden ref={sky}>
        <div className="sky-art" />
        <div className="sky-stars">
          {Array.from({ length: 32 }, (_, i) => (
            <i key={i} style={{ left: (i * 71 % 97) + "%", top: (i * 19 % 35) + "%", animationDelay: -i * 0.57 + "s" }} />
          ))}
        </div>
        <div className="sky-meteor" />
        <div className="city-lights">
          {[[5,55],[6,60],[34,66],[57,73],[77,49],[86,77],[90,79],[92,80]].map(([x,y]) =>
            <i key={x} style={{ left: x + "%", top: y + "%", animationDelay: -x / 7 + "s" }} />)}
        </div>
        {scene === "Rain" && <div className="pixel-rain" />}
      </div>
      <div className="sky-tools" role="group" aria-label="Bengaluru wallpaper">
        {(Object.keys(skies) as SceneName[]).map(name => {
          const Icon = skies[name];
          return <button key={name} aria-label={name} title={name} aria-pressed={name === scene}
            onClick={() => setScene(name)}><Icon size={18} /></button>;
        })}
        <button className="sky-motion" title={paused ? "Resume motion" : "Pause motion"}
          aria-label={paused ? "Resume motion" : "Pause motion"} onClick={() => setPaused(!paused)}>
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>
        <button title="Reset desktop layout" aria-label="Reset desktop layout"
          onClick={() => { setReset(n => n + 1); activate(""); }}><RotateCcw size={16} /></button>
      </div>
      <Layout.Provider value={{ reset, front, activate, movable }}>{children}</Layout.Provider>
    </div>
  );
}

export function DesktopPanel({ id, icon: Icon, title, tools, children }: {
  id: string;
  icon: LucideIcon;
  title: string;
  tools?: ReactNode;
  children: ReactNode;
}) {
  const { reset, front, activate, movable } = useContext(Layout);
  const panel = useRef<HTMLElement>(null);
  const drag = useRef<{ x: number; y: number } | null>(null);
  const [small, collapse] = useState(false);
  const [offset, move] = useState({ x: 0, y: 0 });
  useEffect(() => { move({ x: 0, y: 0 }); collapse(false); }, [reset]);

  // Use the panel's normal layout slot as the origin, even after another drag.
  function reposition(x: number, y: number) {
    const el = panel.current;
    if (!el || !el.offsetParent) return;
    const { clientWidth, clientHeight } = el.offsetParent;
    const dx = Math.min(clientWidth - el.offsetWidth, Math.max(0, el.offsetLeft + x));
    const dy = Math.min(clientHeight - el.offsetHeight, Math.max(0, el.offsetTop + y));
    move({ x: dx - el.offsetLeft, y: dy - el.offsetTop });
  }

  return (
    <section className={"desk-panel panel-" + id} ref={panel} aria-label={title}
      data-front={front === id} data-small={small}
      style={{ transform: "translate3d(" + offset.x + "px," + offset.y + "px,0)" }}
      onFocus={() => activate(id)} onPointerDown={() => activate(id)}>
      <header>
        <div className="panel-grip" role="group" aria-label={title + " position"} tabIndex={movable ? 0 : undefined}
          title={movable ? "Drag to move, arrow keys to reposition, double-click to reset" : undefined}
          onPointerDown={e => {
            if (e.button !== 0 || !e.isPrimary || !movable) return;
            drag.current = { x: e.clientX - offset.x, y: e.clientY - offset.y };
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={e => {
            if (drag.current && e.currentTarget.hasPointerCapture(e.pointerId))
              reposition(e.clientX - drag.current.x, e.clientY - drag.current.y);
          }}
          onLostPointerCapture={() => { drag.current = null; }}
          onDoubleClick={() => move({ x: 0, y: 0 })}
          onKeyDown={e => {
            if (e.key === "Home") move({ x: 0, y: 0 });
            if (!e.key.startsWith("Arrow") || !movable) return;
            e.preventDefault();
            const step = e.shiftKey ? 40 : 10;
            reposition(offset.x + (e.key === "ArrowLeft" ? -step : e.key === "ArrowRight" ? step : 0),
              offset.y + (e.key === "ArrowUp" ? -step : e.key === "ArrowDown" ? step : 0));
          }}>
          <Icon size={18} /> {title}
        </div>
        {!small && tools}
        <button className="panel-collapse" aria-expanded={!small}
          aria-label={(small ? "Expand " : "Collapse ") + title} title={small ? "Expand" : "Collapse"}
          onClick={() => { if (small) move({ x: 0, y: 0 }); collapse(!small); }}>
          {small ? <Square size={13} /> : <Minus size={16} />}
        </button>
      </header>
      {!small && children}
    </section>
  );
}

export function PixelGuide({ project, slug }: { project: string; slug: string }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <aside className="pixel-guide" data-open={open} onKeyDown={e => {
      if (e.key === "Escape") { setOpen(false); trigger.current?.focus(); }
    }}>
      <button ref={trigger} className="guide-face" aria-label="Pip, my portfolio assistant"
        aria-expanded={open} onClick={() => setOpen(!open)}>
        <Image src="/retro/workstation.webp" width={1254} height={1254} unoptimized alt="" draggable={false} />
      </button>
      {open ? (
        <div className="guide-menu" onClick={e => {
          if ((e.target as HTMLElement).closest("a")) setOpen(false);
        }}>
          <header>Pip.exe <button title="Close" aria-label="Close Pip" onClick={() => {
            setOpen(false); trigger.current?.focus();
          }}><X size={17} /></button></header>
          <a href={"#assistant/" + slug}>How did I build {project}? <ChevronRight size={15} /></a>
          <a href="#digit">My impact at Digit <ChevronRight size={15} /></a>
          <a href="#assistant">Ask another question <ChevronRight size={15} /></a>
        </div>
      ) : (
        <button className="guide-note" onClick={() => setOpen(true)} aria-expanded={false}>
          <strong>Hi, I’m Pip!</strong> Ask me about {project}. <ChevronRight size={16} />
        </button>
      )}
    </aside>
  );
}
