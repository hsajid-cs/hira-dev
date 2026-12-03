import { useEffect, useState } from 'react';
import portrait from './assets/hira.jpg.jpg';
import { aboutData, projectsData, experienceData, researchData, certificationsData, volunteeringData } from './data/portfolioData';

const navigation = [
  ['about', 'about'],
  ['projects', 'projects'],
  ['experience', 'work'],
  ['education', 'school'],
  ['research', 'research'],
  ['contact', 'say hi']
];

const tapeColors = ['pink', 'mint', 'butter', 'lilac', 'sky', 'peach'];
const burstBits = ['♥', '♡', '✿', '★', '✦'];
const burstColors = ['#ff5c93', '#ffb5cf', '#b49bff', '#ffd23f', '#5cc8a0', '#6fb7ff'];

function Tape({ color = 'pink', className = '' }) {
  return <span className={'tape tape-' + color + ' ' + className} aria-hidden="true" />;
}

function Scribble() {
  return <svg className="scribble" viewBox="0 0 300 30" preserveAspectRatio="none" aria-hidden="true">
    <path d="M4 18 C 50 6, 90 26, 140 14 S 230 6, 296 16" />
  </svg>;
}

function Doodles() {
  return <div className="doodles" aria-hidden="true">
    <svg className="doodle d1" viewBox="0 0 40 40"><path d="M20 34 C 4 22, 4 8, 14 8 C 18 8, 20 12, 20 14 C 20 12, 22 8, 26 8 C 36 8, 36 22, 20 34 Z" /></svg>
    <svg className="doodle d2" viewBox="0 0 40 40"><path d="M20 4 L24 16 L36 16 L26 24 L30 36 L20 28 L10 36 L14 24 L4 16 L16 16 Z" /></svg>
    <svg className="doodle d3" viewBox="0 0 80 20"><path d="M2 10 Q 12 0, 22 10 T 42 10 T 62 10 T 78 10" /></svg>
    <svg className="doodle d4" viewBox="0 0 40 40"><circle cx="20" cy="20" r="4" /><path d="M20 16 C 14 4, 26 4, 20 16 M24 20 C 36 14, 36 26, 24 20 M20 24 C 26 36, 14 36, 20 24 M16 20 C 4 26, 4 14, 16 20" /></svg>
    <svg className="doodle d5" viewBox="0 0 40 40"><path d="M20 20 m0 0 a2 2 0 1 1 4 0 a6 6 0 1 1 -12 0 a10 10 0 1 1 20 0 a14 14 0 1 1 -28 0" /></svg>
    <svg className="doodle d6" viewBox="0 0 40 40"><path d="M20 4 L22 18 L36 20 L22 22 L20 36 L18 22 L4 20 L18 18 Z" /></svg>
    <svg className="doodle d7" viewBox="0 0 40 40"><path d="M20 34 C 4 22, 4 8, 14 8 C 18 8, 20 12, 20 14 C 20 12, 22 8, 26 8 C 36 8, 36 22, 20 34 Z" /></svg>
    <svg className="doodle d8" viewBox="0 0 40 40"><path d="M20 4 L24 16 L36 16 L26 24 L30 36 L20 28 L10 36 L14 24 L4 16 L16 16 Z" /></svg>
  </div>;
}

function PageHeading({ page, title, note }) {
  return <div className="page-heading">
    <span className="page-label">{page}</span>
    <h2>{title}</h2>
    {note && <p className="page-note">{note}</p>}
  </div>;
}

function ProjectCard({ project, index }) {
  const [liked, setLiked] = useState(false);

  return <article className="project-card" style={{ '--i': index }}>
    <Tape color={tapeColors[index % tapeColors.length]} />
    <div className="project-top">
      <span className="project-number">no. {String(index + 1).padStart(2, '0')}</span>
      <button
        type="button"
        className={'like-button' + (liked ? ' liked' : '')}
        aria-pressed={liked}
        aria-label={(liked ? 'Unlike ' : 'Like ') + project.title}
        onClick={() => setLiked(v => !v)}
      >
        <span className="like-heart">{liked ? '♥' : '♡'}</span>
        <span className="like-text">{liked ? 'ily too' : 'like?'}</span>
      </button>
    </div>
    <h3>{project.title}</h3>
    <p className="project-meta">{project.meta}</p>
    <p className="project-description">{project.body}</p>
    <div className="tag-row">
      {(project.tags || []).map(tag => <span className="tag" key={tag}>{tag}</span>)}
    </div>
    {project.link && <a className="doodle-link" href={project.link} target="_blank" rel="noopener noreferrer">
      go visit it ↗
    </a>}
  </article>;
}

function DiaryEntry({ entry, index }) {
  return <article className="diary-entry">
    <span className="diary-dot" aria-hidden="true">♥</span>
    <div className="diary-page">
      <Tape color={index % 2 ? 'mint' : 'lilac'} className="tape-corner" />
      <p className="diary-meta">{entry.meta}</p>
      <h3>{entry.title}</h3>
      <p>{entry.body}</p>
      {entry.highlights && <ul className="heart-list">
        {entry.highlights.map((item, i) => <li key={i}>{item}</li>)}
      </ul>}
      {entry.toolGroups && <div className="pencil-case">
        <div className="pencil-case-title">✏ my pencil case</div>
        {entry.toolGroups.map(group => <div className="tool-row" key={group.label}>
          <strong>{group.label}</strong>
          <div className="tag-row">{group.items.map(item => <span className="tag" key={item}>{item}</span>)}</div>
        </div>)}
      </div>}
    </div>
  </article>;
}

export default function App() {
  const [active, setActive] = useState('about');

  const projects = projectsData.entries;
  const professionalExperience = experienceData.entries.filter(entry => !entry.title.toLowerCase().includes('computer science'));
  const education = experienceData.entries.filter(entry => entry.title.toLowerCase().includes('computer science'));

  useEffect(() => {
    const sections = document.querySelectorAll('main section[id]');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting && navigation.some(([id]) => id === entry.target.id)) {
          setActive(entry.target.id);
        }
      });
    }, { rootMargin: '-25% 0px -60% 0px' });

    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      elements.forEach(el => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    elements.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // little hearts + sparkles pop out wherever you click
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const onPointerDown = event => {
      for (let i = 0; i < 7; i++) {
        const bit = document.createElement('span');
        const angle = (Math.PI * 2 * i) / 7 + Math.random() * 0.6;
        const distance = 40 + Math.random() * 45;
        bit.className = 'burst';
        bit.textContent = burstBits[Math.floor(Math.random() * burstBits.length)];
        bit.style.left = event.clientX + 'px';
        bit.style.top = event.clientY + 'px';
        bit.style.color = burstColors[Math.floor(Math.random() * burstColors.length)];
        bit.style.setProperty('--dx', Math.cos(angle) * distance + 'px');
        bit.style.setProperty('--dy', Math.sin(angle) * distance - 20 + 'px');
        bit.style.setProperty('--rot', (Math.random() * 120 - 60) + 'deg');
        bit.addEventListener('animationend', () => bit.remove());
        document.body.appendChild(bit);
      }
    };

    window.addEventListener('pointerdown', onPointerDown);
    return () => window.removeEventListener('pointerdown', onPointerDown);
  }, []);

  return <div className="scrapbook">
    <a className="skip-link" href="#main">skip to the good part</a>
    <Doodles />

    <header className="topbar" id="top">
      <a className="logo" href="#top" aria-label="Hira's scrapbook, back to top">
        <span className="logo-scissors" aria-hidden="true">✂</span>
        <span>hira's scrapbook</span>
      </a>
      <nav className="tabs" aria-label="Main navigation">
        {navigation.map(([id, label], i) => <a
          key={id}
          className={'tab tab-' + tapeColors[i % tapeColors.length] + (active === id ? ' active' : '')}
          href={'#' + id}
          aria-current={active === id ? 'true' : undefined}
        >{label}</a>)}
      </nav>
    </header>

    <main id="main">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-text reveal">
          <p className="hello-tag">✿ hello hello ✿</p>
          <h1 id="hero-title">
            hi, i'm <span className="hero-name">hira<Scribble /></span><span className="hero-heart" aria-hidden="true">♥</span>
          </h1>
          <p className="hero-lead">i write code, glue things together (sometimes literally), and fall a little bit in love with every project i start.</p>
          <p className="hero-sub">software engineer by day, glitter goblin by night. ai things, full-stack things, and a lot of googling.</p>
          <div className="hero-buttons">
            <a className="btn btn-pink" href="#projects">see my stuff ↓</a>
            <a className="btn btn-paper" href="https://github.com/hsajid-cs" target="_blank" rel="noopener noreferrer">github ↗</a>
          </div>
          <div className="status-note">
            <Tape color="butter" />
            <span className="status-dot" aria-hidden="true" />
            status: debugging something and pretending it's fine
          </div>
        </div>

        <div className="hero-art reveal">
          <div className="polaroid">
            <Tape color="pink" className="tape-left" />
            <Tape color="mint" className="tape-right" />
            <img src={portrait} alt="Hira Sajid" />
            <p className="polaroid-caption">me, thinking about code (or cake)</p>
          </div>
          <span className="sticker sticker-1" aria-hidden="true">100%<br />human</span>
          <span className="sticker sticker-2" aria-hidden="true">made w/<br />♥</span>
          <span className="sticker sticker-3" aria-hidden="true">certified<br />yapper</span>
          <span className="sticker sticker-4" aria-hidden="true">★</span>
          <div className="float-hearts" aria-hidden="true">
            <span>♥</span><span>♡</span><span>♥</span><span>♡</span><span>♥</span>
          </div>
        </div>
      </section>

      <div className="ribbon" aria-label="Little updates">
        <div className="ribbon-track" aria-hidden="true">
          {[0, 1].map(n => <span key={n}>
            ♥ welcome to my messy little corner of the internet ♥ currently building ai things ✿ always overthinking font choices ★ please don't look at my git history ♥ thank u for stopping by ✿&nbsp;
          </span>)}
        </div>
        <span className="sr-only">Welcome to my messy little corner of the internet. Currently building AI things.</span>
      </div>

      <section id="about" className="spread reveal">
        <PageHeading page="page 01" title="the lore" note="(a short one, i promise)" />
        <div className="about-layout">
          <div className="notebook">
            <Tape color="lilac" />
            {aboutData.entries.map((entry, i) => <p key={i}>{entry.body}</p>)}
            <p className="signature">xoxo, hira</p>
          </div>
          <div className="likes">
            <p className="likes-title">things i like ♥</p>
            <div className="likes-stickers">
              <span>creative coding</span>
              <span>arts & crafts</span>
              <span>machine learning</span>
              <span>making useful things</span>
              <span>tiny ui details</span>
              <span>a good to-do list</span>
            </div>
            <p className="likes-ps">p.s. i will absolutely redesign this page again next month</p>
          </div>
        </div>
      </section>

      <section id="projects" className="spread reveal">
        <PageHeading page="page 02" title="stuff i made" note="(and love very much, like my children)" />
        <div className="projects-grid">
          {projects.map((project, index) => <ProjectCard key={project.title} project={project} index={index} />)}
        </div>
      </section>

      <section id="experience" className="spread reveal">
        <PageHeading page="page 03" title="dear diary, today i worked" note="(places that let me touch their code)" />
        <div className="diary">
          {professionalExperience.map((entry, index) => <DiaryEntry key={entry.title + index} entry={entry} index={index} />)}
        </div>
      </section>

      <section id="education" className="spread reveal">
        <PageHeading page="page 04" title="school days" note="(i did my homework, mostly)" />
        {education.map((entry, index) => <article className="report-card" key={index}>
          <span className="gold-star" aria-hidden="true">★</span>
          <p className="report-meta">{entry.meta}</p>
          <h3>{entry.title}</h3>
          {entry.gpa && entry.classRank && <div className="grade-stamps" aria-label="Academic results">
            <div className="grade-stamp"><span>gpa</span><strong>{entry.gpa}</strong></div>
            <div className="grade-stamp stamp-mint"><span>class rank</span><strong>{entry.classRank}</strong></div>
          </div>}
          <p>{entry.body}</p>
          <p className="teacher-note">teacher's note: very good! talks to the computer a bit too much.</p>
        </article>)}
      </section>

      <section id="research" className="spread reveal">
        <PageHeading page="page 05" title="brain notes" note="(things that live rent-free in my head)" />
        <div className="research-notes">
          {researchData.entries.map((entry, index) => <article className="sticky-note note-butter big-note" key={index}>
            <span className="pin" aria-hidden="true" />
            <p className="note-label">note #{index + 1}</p>
            <h3>{entry.title}</h3>
            <p className="note-meta">{entry.meta}</p>
            <p>{entry.body}</p>
          </article>)}
        </div>
      </section>

      <section className="spread reveal" aria-labelledby="junk-title">
        <div className="page-heading">
          <span className="page-label">page 06</span>
          <h2 id="junk-title">the junk drawer</h2>
          <p className="page-note">(random bits that didn't fit anywhere else)</p>
        </div>
        <div className="junk-drawer">
          <div className="sticky-note note-pink">
            <span className="pin" aria-hidden="true" />
            <p className="note-label">currently</p>
            <p><strong>working:</strong> jr. software engineer @ quest</p>
            <p><strong>building:</strong> ai workflows, rag, apis</p>
            <p><strong>learning:</strong> whatever the next ticket needs</p>
          </div>

          <div className="sticky-note note-mint">
            <Tape color="sky" />
            <p className="note-label">helping out</p>
            <ul className="tiny-list">
              {volunteeringData.entries.map((entry, i) => <li key={i}>
                <strong>{entry.title}</strong>
                <span>{entry.meta}</span>
              </li>)}
            </ul>
          </div>

          <div className="sticky-note note-lilac">
            <span className="pin" aria-hidden="true" />
            <p className="note-label">gold stars i collected</p>
            <ul className="tiny-list">
              {certificationsData.entries.map((entry, i) => <li key={i}>
                <strong>★ {entry.title}</strong>
                <span>{entry.meta}</span>
              </li>)}
            </ul>
          </div>

          <div className="sticky-note note-sky">
            <Tape color="pink" />
            <p className="note-label">visitors</p>
            <div className="visitor-counter" aria-label="Decorative visitor counter">001427</div>
            <p className="tiny-copy">people who stopped by. (made up, but you count ♥)</p>
          </div>
        </div>
      </section>

      <section id="contact" className="spread contact reveal">
        <div className="letter-stack">
          <div className="envelope-behind" aria-hidden="true" />
          <div className="love-letter">
            <span className="wax-seal" aria-hidden="true">♥</span>
            <p className="page-label">page 07</p>
            <h2>write me a letter?</h2>
            <p>got a project, a question, or just want to say hi? my github is always open. my heart too, but github is easier to find.</p>
            <a className="btn btn-pink" href="https://github.com/hsajid-cs" target="_blank" rel="noopener noreferrer">open github ↗</a>
            <p className="signature">yours, hira ♡</p>
          </div>
        </div>
      </section>
    </main>

    <footer className="footer">
      <p>made with react, glue sticks & a little bit of hope ♥</p>
      <p>© 2026 hira sajid · <a href="#top">back to top ↑</a></p>
    </footer>
  </div>;
}
