import { useState } from "react";
import {
  PHOTOS,
  GITHUB,
  LINKEDIN,
  LEETCODE,
  CHAPTERS,
  ORIGIN_PANELS,
  POWERS,
  PROJECT_TABS,
  PROJECTS,
  BADGES,
  HACKATHONS,
} from "./data";
import { useActiveChapter, useRevealAll, useScrollProgress, useSfxBursts } from "./hooks";
import "./comic.css";

const CHAPTER_IDS = CHAPTERS.map((c) => c.id);

/* ───────────────────────── shared bits ───────────────────────── */

function Photo({ src, alt, label = "Photo goes here" }) {
  if (src) return <img className="photo" src={src} alt={alt} />;
  return (
    <div className="photo photo--empty" role="img" aria-label={`Placeholder: ${label}`}>
      <span>📸</span>
      <strong>{label}</strong>
      <small>Add it in src/comic/data.js</small>
    </div>
  );
}

function Burst({ children, className = "" }) {
  return (
    <span className={`burst ${className}`}>
      <span>{children}</span>
    </span>
  );
}

function ChapterTitle({ number, title, sub }) {
  return (
    <header className="chapter-title" data-reveal>
      <span className="chapter-title__num">Chapter {number}</span>
      <h2>{title}</h2>
      {sub && <p className="chapter-title__sub">{sub}</p>}
    </header>
  );
}

/* ───────────────────────── masthead / nav ───────────────────────── */

function Masthead() {
  const active = useActiveChapter(CHAPTER_IDS);
  const progress = useScrollProgress();
  const page = CHAPTER_IDS.indexOf(active) + 1;

  return (
    <nav className="masthead" aria-label="Chapters">
      <a href="#cover" className="masthead__logo">
        SAMIDHA <em>COMICS</em>
      </a>
      <ul className="masthead__links">
        {CHAPTERS.map((c) => (
          <li key={c.id}>
            <a href={`#${c.id}`} className={active === c.id ? "is-active" : ""}>
              {c.label}
            </a>
          </li>
        ))}
      </ul>
      <span className="masthead__page">
        PG {page}/{CHAPTERS.length}
      </span>
      <span className="masthead__progress" style={{ transform: `scaleX(${progress})` }} />
    </nav>
  );
}

/* ───────────────────────── cover ───────────────────────── */

function Cover() {
  return (
    <section id="cover" className="chapter cover">
      <div className="cover__frame">
        <div className="cover__topline">
          <span>ISSUE #1</span>
          <span>Graphic Era University · CSE</span>
          <span>2026</span>
        </div>

        <div className="cover__grid">
          <div className="cover__text">
            <p className="caption caption--yellow cover__meet">Meet the</p>
            <h1 className="cover__title">
              <span className="cover__title-small">Friendly Neighbourhood</span>
              <span className="cover__title-big">Developer</span>
              <span className="cover__name">SAMIDHA!</span>
            </h1>
            <p className="cover__blurb">
              Full-stack builder. AI/ML explorer. Professional bug squasher. Turn the page to
              follow Samidha's greatest adventures!
            </p>
            <a href="#origin" className="btn btn--pop">
              Start reading ➜
            </a>
          </div>

          <div className="cover__art">
            <div className="panel cover__photo">
              <Photo src={PHOTOS.cover} alt="Samidha Joshi" label="Cover photo" />
              <span className="halftone-overlay" aria-hidden="true" />
            </div>
            <div className="bubble cover__bubble">
              Hi! I write code… and occasionally save the build. 🕸️
            </div>
            <Burst className="cover__burst">NEW!</Burst>
          </div>
        </div>

        <div className="cover__footer">
          <span className="barcode" aria-hidden="true" />
          <span className="cover__scroll">▼ Scroll to turn the page ▼</span>
          <span className="cover__price">₹0 · Free forever</span>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── origin (about) ───────────────────────── */

function Origin() {
  return (
    <section id="origin" className="chapter">
      <ChapterTitle
        number={1}
        title="The Origin Story"
        sub="Every hero starts somewhere. This one started with a compiler error."
      />
      <div className="origin__grid">
        <div className="panel origin__photo" data-reveal>
          <Photo src={PHOTOS.origin} alt="Samidha at university" label="Origin-story photo" />
          <span className="caption caption--yellow origin__photo-cap">
            Samidha Joshi · CS student
          </span>
        </div>
        {ORIGIN_PANELS.map((p, i) => (
          <div key={i} className={`panel origin__panel origin__panel--${i + 1}`} data-reveal>
            <span className="caption">{p.caption}</span>
            <p>{p.text}</p>
            {p.sfx && <Burst className="origin__sfx">{p.sfx}</Burst>}
          </div>
        ))}
      </div>
    </section>
  );
}

/* ───────────────────────── powers (interests) ───────────────────────── */

function PowerCard({ power, onActivate }) {
  const [on, setOn] = useState(false);
  const toggle = (e) => {
    setOn((v) => !v);
    if (!on) {
      const r = e.currentTarget.getBoundingClientRect();
      onActivate(r.left + r.width / 2, r.top + 40, power.sfx);
    }
  };

  return (
    <div className="power-wrap" data-reveal>
      <button
        type="button"
        className={`power${on ? " is-on" : ""}`}
        onClick={toggle}
        aria-pressed={on}
        aria-label={`${power.name}: ${on ? "hide" : "show"} details`}
      >
        <span className="power__inner">
          <span className="power__face power__front">
            <span className="power__kicker">Super power</span>
            <span className="power__name">{power.name}</span>
            <span className="power__tagline">{power.tagline}</span>
            <span className="power__cta">Tap to activate ⚡</span>
          </span>
          <span className="power__face power__back">
            <span className="power__name power__name--sm">{power.name}</span>
            <span className="power__detail">{power.detail}</span>
            <span className="power__gear-label">Gadgets:</span>
            <span className="chips">
              {power.gear.map((g) => (
                <span key={g} className="chip">
                  {g}
                </span>
              ))}
            </span>
          </span>
        </span>
      </button>
    </div>
  );
}

function Powers({ fire }) {
  return (
    <section id="powers" className="chapter">
      <ChapterTitle
        number={2}
        title="Areas of Interest"
        sub="With great power comes great responsibility… to write clean code."
      />
      <div className="powers__grid">
        {POWERS.map((p) => (
          <PowerCard key={p.id} power={p} onActivate={fire} />
        ))}
        <div className="panel powers__lab" data-reveal>
          <Photo src={PHOTOS.lab} alt="Samidha at the keyboard" label="At-the-keyboard photo" />
          <div className="bubble bubble--thought powers__thought">
            …one more feature, then I'll sleep.
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── adventures (projects) ───────────────────────── */

function ProjectPanel({ project, index }) {
  const primary = project.demo || project.github;
  const Tag = primary ? "a" : "div";
  const linkProps = primary ? { href: primary, target: "_blank", rel: "noreferrer" } : {};

  return (
    <article
      className={`panel project project--${index % 3}`}
      data-reveal
      style={{ "--d": `${index * 80}ms` }}
    >
      <Tag className="project__main" {...linkProps}>
        <span className="project__issue">#{String(project.issue).padStart(2, "0")}</span>
        {project.course && <span className="caption caption--yellow">{project.course}</span>}
        <h3 className="project__name">{project.name}</h3>
        <p className="project__tagline">{project.tagline}</p>
        <p className="project__desc">{project.description}</p>
        <span className="chips">
          {project.tech.map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
        </span>
      </Tag>
      <div className="project__links">
        {project.github ? (
          <a href={project.github} target="_blank" rel="noreferrer" className="btn btn--sm">
            Code ➜
          </a>
        ) : (
          <span className="btn btn--sm btn--off">Repo coming soon</span>
        )}
        {project.demo && (
          <a href={project.demo} target="_blank" rel="noreferrer" className="btn btn--sm btn--pop">
            Live demo ➜
          </a>
        )}
      </div>
    </article>
  );
}

function Adventures({ fire }) {
  const [tab, setTab] = useState(PROJECT_TABS[0].id);
  const shown = PROJECTS.filter((p) => p.tab === tab);

  const pick = (t, e) => {
    if (t.id === tab) return;
    setTab(t.id);
    const r = e.currentTarget.getBoundingClientRect();
    fire(r.left + r.width / 2, r.top, t.sfx);
  };

  return (
    <section id="adventures" className="chapter">
      <ChapterTitle
        number={3}
        title="Samidha's Great Adventures"
        sub="Projects (other than saving the world 😉)"
      />

      <div className="tabs" role="tablist" aria-label="Project categories">
        {PROJECT_TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            type="button"
            aria-selected={tab === t.id}
            className={`tab${tab === t.id ? " is-active" : ""}`}
            onClick={(e) => pick(t, e)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="projects" key={tab}>
        {shown.map((p, i) => (
          <ProjectPanel key={p.id} project={p} index={i} />
        ))}
      </div>
      <p className="more-on-github" data-reveal>
        More issues in the archive →{" "}
        <a href={GITHUB} target="_blank" rel="noreferrer">
          github.com/Samidhajoshi
        </a>
      </p>
    </section>
  );
}

/* ───────────────────────── hall of fame (achievements) ───────────────────────── */

function BadgeStamp({ badge, onHit }) {
  const [spin, setSpin] = useState(false);
  const click = (e) => {
    setSpin(true);
    setTimeout(() => setSpin(false), 700);
    const r = e.currentTarget.getBoundingClientRect();
    onHit(r.left + r.width / 2, r.top, "KA-CHING!");
  };

  const body = (
    <>
      <span className={`badge__medal${badge.plain ? " badge__medal--plain" : ""}${spin ? " is-spinning" : ""}`}>
        {badge.image ? (
          <img src={badge.image} alt="" />
        ) : (
          <span className="badge__emblem">{badge.emblem}</span>
        )}
      </span>
      <span className="badge__title">{badge.title}</span>
      <span className="badge__by">{badge.by}</span>
      <span className="badge__blurb">{badge.blurb}</span>
    </>
  );

  return (
    <div className="badge-wrap" data-reveal>
      {badge.link ? (
        <a
          className="badge"
          href={badge.link}
          target="_blank"
          rel="noreferrer"
          onClick={click}
        >
          {body}
        </a>
      ) : (
        <button type="button" className="badge" onClick={click}>
          {body}
        </button>
      )}
    </div>
  );
}

function HallOfFame({ fire }) {
  return (
    <section id="hall-of-fame" className="chapter">
      <ChapterTitle number={4} title="Hall of Fame" sub="Badges earned & battles fought." />

      <h3 className="sub-head" data-reveal>
        <span className="caption caption--yellow">Part 1</span> Badges of Honour
      </h3>
      <div className="badges">
        {BADGES.map((b) => (
          <BadgeStamp key={b.id} badge={b} onHit={fire} />
        ))}
      </div>

      <h3 className="sub-head" data-reveal>
        <span className="caption caption--yellow">Part 2</span> Hackathon Battles
      </h3>
      <div className="battles">
        {HACKATHONS.map((h, i) => (
          <article
            key={h.id}
            className="panel battle"
            data-reveal
            style={{ "--d": `${i * 100}ms` }}
          >
            <Burst className="battle__sfx">{h.sfx}</Burst>
            <span className="battle__org">{h.org}</span>
            <h4 className="battle__name">{h.name}</h4>
            <span className="battle__result">{h.result}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ───────────────────────── finale ───────────────────────── */

function Finale() {
  return (
    <section id="finale" className="chapter finale">
      <div className="panel finale__panel" data-reveal>
        <div className="finale__photo">
          <Photo src={PHOTOS.finale} alt="Samidha waving" label="Finale photo" />
        </div>
        <div className="finale__text">
          <p className="finale__tbc">To be continued…</p>
          <p>
            Will Samidha ship the next big project? Will the tests pass on the first try? Find out
            in the next issue!
          </p>
          <div className="finale__actions">
            <a href={GITHUB} target="_blank" rel="noreferrer" className="btn btn--pop">
              Follow on GitHub ➜
            </a>
            <a href={LINKEDIN} target="_blank" rel="noreferrer" className="btn btn--pop">
              Connect on LinkedIn ➜
            </a>
            <a href={LEETCODE} target="_blank" rel="noreferrer" className="btn btn--pop">
              Battle on LeetCode ➜
            </a>
            <a href="#cover" className="btn">
              Back to cover ▲
            </a>
          </div>
        </div>
      </div>
      <p className="colophon">
        © {new Date().getFullYear()} Samidha Joshi · Written, drawn & debugged in-house.
      </p>
    </section>
  );
}

/* ───────────────────────── root ───────────────────────── */

export default function Comic() {
  useRevealAll();
  const { bursts, fire } = useSfxBursts();

  return (
    <div className="comic">
      <div className="comic__bg" aria-hidden="true" />
      <Masthead />
      <main>
        <Cover />
        <Origin />
        <Powers fire={fire} />
        <Adventures fire={fire} />
        <HallOfFame fire={fire} />
        <Finale />
      </main>
      <div className="sfx-layer" aria-hidden="true">
        {bursts.map((b) => (
          <span
            key={b.id}
            className="sfx"
            style={{ left: b.x, top: b.y, "--rot": `${b.rot}deg` }}
          >
            {b.text}
          </span>
        ))}
      </div>
    </div>
  );
}
