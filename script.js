// The order here is the order on the page. Only public repositories get links.
const projects = [
  {
    title: 'InterLens',
    category: 'ai',
    art: 'interview',
    summary:
      'An interview copilot that combines live transcripts, speech and video to suggest follow-up questions.',
    detail:
      'I co-developed InterLens with Aryan Gupta. We trained 11 PyTorch models. When the transcript fell behind during calls, we moved Whisper to the GPU. Replaying one recorded interview, we measured a drop in median delay from 169.7 seconds to 1.5 seconds. Interviewers review feedback before sharing it. Scores trained on synthetic examples still need validation against human ratings.',
    tech: ['PyTorch', 'FastAPI', 'Next.js', 'LiveKit'],
    repo: 'InterLens',
    prototype: 'minor_prjct',
  },
  {
    title: 'NexusAI',
    category: 'ai',
    art: 'nexus',
    summary: 'A chat assistant that routes requests to Gmail or Gemini using a custom intent classifier.',
    detail:
      'I trained an intent classifier with TF-IDF and logistic regression to route requests. A Node.js service connects to Gmail through OAuth, sends progress updates over Socket.IO and passes the results to Gemini for a conversational reply.',
    tech: ['React', 'Node.js', 'scikit-learn', 'Gemini'],
    repo: 'NexusAI',
  },
  {
    title: 'NetSecure',
    category: 'security',
    art: 'shield',
    summary:
      'A security dashboard that runs assessments in the background and turns findings into shareable reports.',
    detail:
      'During my cybersecurity internship at Uptricks, I built a workspace for organising assessments by project. Teams can review findings, track background jobs and export reports as PDF or HTML. Celery and Redis handle long-running tasks while the dashboard stays responsive.',
    tech: ['FastAPI', 'React', 'PostgreSQL', 'Docker'],
    repo: 'Netsecure',
  },
  {
    title: 'RefineAI',
    category: 'ai',
    summary:
      'A code review tool that finds duplicate or unused code and suggests smaller, clearer revisions.',
    detail:
      'I combined Tree-sitter syntax trees with LLM-assisted rewriting and automated validation. A VS Code extension and GitHub pull request integration bring suggestions into the places developers already review code.',
    tech: ['Python', 'TypeScript', 'Tree-sitter', 'AWS'],
  },
  {
    title: 'FocusBuddy',
    category: 'web',
    summary:
      'A study companion with Pomodoro timers, optional webcam-based focus tracking and a personal progress dashboard.',
    detail:
      'I used TensorFlow.js for browser-based focus detection and connected study sessions to a planner and history view. Students can look back at their study patterns, build streaks and earn badges.',
    tech: ['React', 'TensorFlow.js', 'Firebase', 'MongoDB'],
    repo: 'FocusBuddy',
    demo: 'https://focus-buddy-azure.vercel.app/',
  },
  {
    title: 'TaxWise',
    category: 'web',
    summary:
      'A tax calculator and filing assistant for comparing India’s old and new income tax regimes side by side.',
    detail:
      'I built an income tracker and a modular calculation engine that breaks down the tax due under each regime. Users can explore the results in charts and export a PDF summary for filing.',
    tech: ['React', 'Express', 'MongoDB', 'Chart.js'],
    repo: 'taxwise',
  },
  {
    title: 'Candidate Dashboard',
    category: 'web',
    summary:
      'A responsive workspace for finding applicants, checking application status and reviewing candidate profiles.',
    detail:
      'I built the dashboard in vanilla JavaScript. It supports live search by name or email, status filters, detailed profiles and a validated form for adding applicants.',
    tech: ['JavaScript', 'HTML', 'CSS'],
    repo: 'candidate-dashboard',
    demo: 'https://candidate-dashboard-livid.vercel.app/',
  },
  {
    title: 'QuestHub',
    category: 'web',
    summary: 'A challenge platform where people complete quests, submit proof and earn rewards after review.',
    detail:
      'I built separate flows for participants and administrators. Participants follow progress on a leaderboard, while organisers create quests, review submissions and manage rewards.',
    tech: ['React', 'Tailwind CSS', 'Express', 'MongoDB'],
  },
  {
    title: 'Talent Connect Hub',
    category: 'web',
    summary:
      'A recruitment portal that brings employer requests and job applications into one hiring workflow.',
    detail:
      'Candidates can browse jobs and upload a resume, while employers can send hiring requests. The backend organises submissions and emails a daily summary to the recruitment team.',
    tech: ['React', 'TypeScript', 'Node.js', 'MongoDB'],
  },
  {
    title: 'User Behavior Analytics',
    category: 'web',
    summary: 'An analytics dashboard that shows where users spend time and where they leave a product flow.',
    detail:
      'I connected interaction events to individual sessions and built funnel charts to compare feature usage. Teams can see which steps lose the most users and decide where to improve the experience.',
    tech: ['React', 'Express', 'MongoDB', 'Chart.js'],
  },
  {
    title: 'Web Vulnerability Scanner',
    category: 'security',
    summary:
      'A web security assessment project that groups findings by severity and creates readable HTML reports.',
    detail:
      'My Automated Web Vulnerability Scanner & Exploit Generator project focuses on documenting web application risks. It presents findings in terminal and HTML reports so developers can prioritise fixes.',
    tech: ['Python', 'Requests', 'BeautifulSoup'],
  },
  {
    title: 'Phishing Detection',
    category: 'security',
    summary: 'An explainable risk score that helps people understand why a link might be suspicious.',
    detail:
      'I built a Python tool that reviews URL characteristics and summarises warning signs. It pairs a score from 0 to 100 with an explanation and a simple risk classification.',
    tech: ['Python', 'URL parsing', 'Heuristics'],
  },
];

const menu = document.querySelector('#menu');
const nav = document.querySelector('nav');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}
menu.onclick = () => toggleMenu(!nav.classList.contains('open'));
document.addEventListener('click', (event) => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
document.querySelector('#mute').onclick = () => document.querySelector('#sound').click();
const header = document.querySelector('header');
const sections = Array.from(nav.querySelectorAll('a'), (a) => [a, document.querySelector(a.hash)]);
function setActive() {
  const bottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 3;
  header.classList.toggle('scrolled', scrollY > 28);
  const active = bottom
    ? sections.at(-1)
    : sections.filter(([, el]) => el.getBoundingClientRect().top <= 135).at(-1);
  for (const entry of sections) {
    if (entry === active) entry[0].setAttribute('aria-current', 'location');
    else entry[0].removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', setActive, { passive: true });
window.addEventListener('resize', setActive);
setActive();

const gallery = document.querySelector('#gallery');
const dialog = document.querySelector('dialog');
const filters = document.querySelectorAll('[data-filter]');
const more = document.querySelector('#more');
const archive = document.querySelector('#archive');
const listing = document.querySelector('#listing');
const search = document.querySelector('#query');
const arrow = '<svg class="icon" aria-hidden="true"><use href="#arrow"/></svg>';

function art(project) {
  if (!project.art) return '';
  return `<span class="visual ${project.art}" aria-hidden="true"><img src="art/projects.webp" alt="" width="1024" height="1536" loading="lazy"></span>`;
}
function tags(project) {
  return `<span class="tags">${project.tech.map((t) => `<span>${t}</span>`).join('')}</span>`;
}
function openProject(project) {
  const links = [
    [project.repo && 'https://github.com/Tresha14/' + project.repo, 'GitHub'],
    [project.demo, 'Live demo'],
    [project.prototype && 'https://github.com/Tresha14/' + project.prototype, 'Earlier prototype'],
  ].filter(([url]) => url);
  document.querySelector('#details').innerHTML = `
    ${art(project)}
    <div class="detail">
      <h2 id="detail-title">${project.title}</h2>
      <p class="detail-text">${project.summary}</p>
      <p class="detail-text">${project.detail}</p>
      ${tags(project)}
      ${
        links.length
          ? `<div class="detail-links">${links
              .map(
                ([url, name]) =>
                  `<a href="${url}" rel="noopener noreferrer" target="_blank">${name} ${arrow}</a>`,
              )
              .join('')}</div>`
          : ''
      }
    </div>`;
  dialog.showModal();
  dialog.scrollTop = 0;
}
dialog.querySelector('.close').onclick = () => dialog.close();
dialog.addEventListener('click', (e) => {
  if (e.target === dialog) dialog.close();
});

function projectButton(project, type, content) {
  const button = document.createElement('button');
  button.className = type;
  button.setAttribute('aria-haspopup', 'dialog');
  button.innerHTML = content;
  button.onclick = () => openProject(project);
  return button;
}

for (const project of projects.filter((project) => project.art)) {
  const feature = document.createElement('article');
  feature.className = 'feature';
  feature.append(
    projectButton(
      project,
      'card',
      `${art(project)}
    <span class="card-heading">${project.title}${arrow}</span>
    <span class="card-copy">${project.summary}</span>${tags(project)}`,
    ),
  );
  const source = document.createElement('a');
  source.className = 'repo';
  source.href = 'https://github.com/Tresha14/' + project.repo;
  source.setAttribute('aria-label', project.title + ' on GitHub');
  source.innerHTML = '<svg class="icon"><use href="#github"/></svg>';
  feature.append(source);
  gallery.append(feature);
}

const rows = projects.map((project) => {
  const row = projectButton(
    project,
    'row',
    `<span><strong class="card-heading">${project.title}</strong>
    <small>${project.tech.join(' · ')}</small></span>
    <span class="description">${project.summary}</span>${arrow}`,
  );
  listing.append(row);
  return row;
});
let category = 'all';
function filterArchive() {
  let count = 0;
  const terms = search.value.trim().toLowerCase().split(/\s+/);
  projects.forEach((project, i) => {
    const content = [project.title, project.summary, project.detail, ...project.tech].join(' ').toLowerCase();
    const match =
      (category === 'all' || category === project.category) && terms.every((t) => content.includes(t));
    rows[i].hidden = !match;
    if (match) count++;
  });
  document.querySelector('#result').textContent = count
    ? `Showing ${count} of ${projects.length} projects`
    : 'No matches. Try another keyword or category.';
}
filters.forEach((button) => {
  button.onclick = () => {
    category = button.dataset.filter;
    filters.forEach((f) => f.setAttribute('aria-pressed', String(f === button)));
    filterArchive();
  };
});
search.oninput = filterArchive;

function showArchive(open) {
  archive.hidden = !open;
  gallery.hidden = open;
  more.setAttribute('aria-expanded', String(open));
  more.innerHTML =
    (open ? 'Featured work' : `All ${projects.length} projects`) +
    '<svg class="icon" aria-hidden="true"><use href="#down"/></svg>';
  document.querySelector('#projects h2').innerHTML =
    '<span>01</span>' + (open ? 'Project archive' : 'Selected work');
  if (open) {
    filterArchive();
    search.focus({ preventScroll: true });
    document.querySelector('#projects').scrollIntoView({ block: 'start' });
  }
}
more.onclick = () => showArchive(archive.hidden);
showArchive(false);

// Keep the example in the intro connected to its full project write-up.
for (const button of document.querySelectorAll('[data-project]')) {
  const example = projects.find((p) => p.title === button.dataset.project);
  button.addEventListener('click', () => openProject(example));
}

// The sky sparkles are positioned independently of the text and leave the illustration still.
const sky = document.querySelector('.sky');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
for (let i = 0; i < 44; ++i) {
  const star = document.createElement('i');
  star.style.left = ((i * 38.2 + 5) % 100) + '%';
  star.style.top = ((i * i * 7.1 + 10) % 41) + '%';
  star.style.animationDelay = -((i * 1.35) % 4.5) + 's';
  sky.append(star);
}
const cat = document.querySelector('.cat');
cat.addEventListener('click', () => {
  const heart = cat.querySelector('svg');
  if (motion.matches) {
    cat.classList.toggle('loved');
    return;
  }
  for (let i = 0; i < 5; i++) {
    const pop = heart.cloneNode(true);
    cat.append(pop);
    const x = (i - 2) * 15;
    const anim = pop.animate(
      [
        { transform: 'translate(0, 0) scale(.35)', opacity: 0 },
        { opacity: 1, offset: 0.2 },
        { transform: `translate(${x}px, ${-70 + Math.abs(x)}px) scale(1.25)`, opacity: 0 },
      ],
      { duration: 1000, delay: i * 72, easing: 'ease-out' },
    );
    anim.onfinish = () => pop.remove();
  }
});
