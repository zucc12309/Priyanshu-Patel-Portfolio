"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Download,
  Award,
  Menu,
  X,
} from "lucide-react";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import { profile, impact, certifications } from "@/lib/data";
import {
  builderProjects,
  skillCategories,
  tools,
  featuredSlugs,
} from "@/lib/showcase";
import { getProject } from "@/lib/projects";
import { Monogram } from "@/components/site/monogram";
import { SwiggyBuildersMember } from "@/components/swiggy-builders";
import { AskPanel } from "@/components/site/assistant";
import { Contact } from "@/components/site/contact";
import "./review.css";

function Gallery() {
  const [selected, select] = useState(0);
  const product = builderProjects[selected];
  const project = getProject(featuredSlugs[selected])!;
  function shift(d: number) {
    select((selected + d + builderProjects.length) % builderProjects.length);
  }
  return (
    <section className="band" id="projects">
      <small>Independent projects</small>
      <h2>
        What I <em>build.</em>
      </h2>
      <p>
        I define the problem, design the system and use AI to help me build and
        test each product outside my work at Digit.
      </p>
      <div className="picker">
        {builderProjects.map((item, i) => (
          <button
            key={item.id}
            aria-pressed={i === selected}
            onClick={() => select(i)}
          >
            {getProject(featuredSlugs[i])!.title}
          </button>
        ))}
      </div>
      <div className="feature">
        <div className="carousel">
          <AnimatePresence mode="wait">
            <motion.div
              key={project.slug}
              className={"photo " + project.slug}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.03 }}
              transition={{ duration: 0.25 }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.32}
              onDragEnd={(_, info) => {
                if (Math.abs(info.offset.x) > 48)
                  shift(info.offset.x < 0 ? 1 : -1);
              }}
            >
              {project.screens!.slice(0, 3).map((s) => (
                <Image
                  draggable={false}
                  key={s.src}
                  className={s.kind}
                  src={s.src}
                  alt={s.alt}
                  width={s.width}
                  height={s.height}
                />
              ))}
            </motion.div>
          </AnimatePresence>
          <div className="controls">
            <button aria-label="Previous project" onClick={() => shift(-1)}>
              <ArrowLeft />
            </button>
            <button aria-label="Next project" onClick={() => shift(1)}>
              <ArrowRight />
            </button>
          </div>
        </div>
        <motion.article
          key={product.id}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          aria-live="polite"
        >
          <small>
            {product.status} ·{" "}
            {product.repo ? "Open source" : "Private project"}
          </small>
          <h3>{project.title}</h3>
          {project.slug === "ai-lifeadmin-os" && <SwiggyBuildersMember />}
          <p>{product.problem}</p>
          <p>{product.solution}</p>
          <div className="stack">{product.stack.join("  /  ")}</div>
          <Link className="action" href={"/projects/" + project.slug}>
            Case study <ArrowUpRight size={16} />
          </Link>
          <details>
            <summary>What I learned</summary>
            {product.learnings.map((l) => (
              <p key={l}>{l}</p>
            ))}
          </details>
        </motion.article>
      </div>
    </section>
  );
}
export default function Page() {
  const [ask, setAsk] = useState(false),
    [menu, setMenu] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <MotionConfig reducedMotion="user">
      <main
        className="folio"
        onKeyDown={(e) => {
          if (e.key === "Escape" && menu) {
            setMenu(false);
            trigger.current?.focus();
          }
        }}
      >
        <header>
          <Link href="/" className="mark">
            PP<span>.</span>
          </Link>
          <nav className={menu ? "open" : ""} onClick={() => setMenu(false)}>
            <a href="#about">About</a>
            <Link href="/experience">Experience</Link>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <button onClick={() => setAsk(true)}>Ask AI</button>
            <a href="#contact">Contact</a>
          </nav>
          <a className="cv" href={profile.resume} download>
            Résumé <Download size={15} />
          </a>
          <button
            className="menu"
            aria-expanded={menu}
            aria-label="Navigation"
            ref={trigger}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </header>
        <Monogram />
        <section className="band" id="about">
          <small>
            <Award size={17} /> Tech Titan Award · Digit Life Insurance
          </small>
          <h2>
            Business <em>analysis.</em>
          </h2>
          <p>
            I support Group Life products handling over two lakh transactions a
            month. I use SQL to trace failures, define API contracts with
            engineering and test changes with the team.
          </p>
          <div className="numbers">
            {impact.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.09 }}
                viewport={{ once: true }}
              >
                <strong>{item.value}</strong>
                {item.label}
              </motion.div>
            ))}
          </div>
          <p>
            I studied finance and computer science at MPSTME, Mumbai. Away from
            work, I sketch, play games, work out and experiment with AI-assisted
            development.
          </p>
          <Link className="action" href="/experience">
            My experience <ArrowUpRight size={16} />
          </Link>
        </section>
        <Gallery />
        <section id="skills" className="band">
          <small>Skills & tools</small>
          <h2>
            How I <em>work.</em>
          </h2>
          {skillCategories.map((group) => (
            <details key={group.label}>
              <summary>{group.label}</summary>
              {group.skills.map((skill) => (
                <div className="skill" key={skill.name}>
                  {skill.name}
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: skill.pct / 100 }}
                  />
                  {skill.pct}%
                </div>
              ))}
            </details>
          ))}
          <details>
            <summary>Certifications</summary>
            {certifications.map((c) => (
              <p key={c}>{c}</p>
            ))}
          </details>
          <div className="tools">
            {tools.map((tool) => (
              <span key={tool.name}>{tool.name}</span>
            ))}
          </div>
          <p>
            I’m exploring agentic AI, product analytics and AI-native product
            design.
          </p>
        </section>
        <Contact />
      </main>
      {ask && <AskPanel onClose={() => setAsk(false)} />}
    </MotionConfig>
  );
}
