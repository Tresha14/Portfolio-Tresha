// The order here is the order on the page. Only public repositories get links.
const projects = [
  {
    title: 'InterLens',
    category: 'ai',
    art: 'interview',
    summary:
      'An interview assistant that transcribes conversations and suggests follow-up questions in real time.',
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
    summary: 'A chat assistant that understands email requests and connects to Gmail to carry them out.',
    detail:
      'I trained an intent classifier with TF-IDF and logistic regression to route requests. A Node.js service connects to Gmail through OAuth, sends progress updates over Socket.IO and passes the results to Gemini for a conversational reply.',
    tech: ['React', 'Node.js', 'scikit-learn', 'Gemini'],
    repo: 'NexusAI',
  },
  {
    title: 'NetSecure',
    category: 'security',
    art: 'shield',
    summary: 'A dashboard for reviewing network activity, tracking security risks and sharing reports.',
    detail:
      'During my cybersecurity internship at Uptricks, I built a workspace for organising assessments by project. Teams can review findings, track background jobs and export reports as PDF or HTML. Celery and Redis handle long-running tasks while the dashboard stays responsive.',
    tech: ['Python', 'FastAPI', 'React', 'PostgreSQL'],
    tools: ['Docker', 'Celery', 'Redis', 'Nmap', 'Scapy', 'NVD'],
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
      'I built a reporting tool that explains web application risks and organises the results by severity so developers can prioritise fixes.',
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
menu.onclick = () => {
  const open = !nav.classList.contains('open');
  toggleMenu(open);
  if (open) nav.querySelector('a').focus({ preventScroll: true });
};
document.addEventListener('focusin', (e) => {
  if (!nav.contains(e.target) && e.target !== menu) toggleMenu(false);
});
document.addEventListener('click', (event) => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
const sections = Array.from(nav.querySelectorAll('a'), (a) => [a, document.querySelector(a.hash)]);
function setActive() {
  const bottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 3;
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
  return `<span class="visual" aria-hidden="true"><img src="art/${project.art}.svg" alt="" width="640" height="320" loading="lazy"></span>`;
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
      ${tags({ ...project, tech: [...project.tech, ...(project.tools || [])] })}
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
    const content = [
      project.title,
      project.summary,
      project.detail,
      project.category === 'security' ? 'cybersecurity' : project.category,
      ...project.tech,
      ...(project.tools || []),
    ]
      .join(' ')
      .toLowerCase();
    const match =
      (category === 'all' || category === project.category) && terms.every((t) => content.includes(t));
    rows[i].hidden = !match;
    if (match) count++;
  });
  document.querySelector('#result').textContent = count
    ? `Showing ${count} of ${projects.length} projects`
    : 'No matches. Try another keyword or category.';
}
function selectCategory(next) {
  category = next;
  filters.forEach((f) => f.setAttribute('aria-pressed', String(f.dataset.filter === category)));
  filterArchive();
}
filters.forEach((button) => {
  button.onclick = () => selectCategory(button.dataset.filter);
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
    document.querySelector('[data-filter][aria-pressed=true]').focus({ preventScroll: true });
    document.querySelector('#projects').scrollIntoView({ block: 'start' });
  }
}
more.onclick = () => {
  if (archive.hidden) {
    search.value = '';
    selectCategory('all');
  }
  showArchive(archive.hidden);
};
showArchive(false);

document.querySelector('#security-work').onclick = () => {
  search.value = '';
  selectCategory('security');
  showArchive(true);
  if (location.hash !== '#projects') history.pushState(null, '', '#projects');
};

// Reveal each role once. Without JS or with reduced motion, the entire timeline is readable.
const timeline = document.querySelector('.jobs');
const roles = [...timeline.querySelectorAll('article')];
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let progress = 0;
function updateTimeline() {
  const { top, height } = timeline.getBoundingClientRect();
  const edge = window.innerHeight * 0.87;
  const lineTop = top + 12;
  const fraction = Math.min(1, (edge - lineTop) / (height - 12));
  if (fraction <= progress) return;

  progress = fraction;
  timeline.style.setProperty('--progress', progress);
  let stagger = 0;
  for (const role of roles) {
    if (role.classList.contains('reached')) continue;
    if (role.getBoundingClientRect().top + 12 > edge) break;
    role.style.setProperty('--delay', stagger + 'ms');
    role.classList.add('reached');
    stagger += 125;
  }
  if (progress === 1) stopTracking();
}

function stopTracking() {
  window.removeEventListener('scroll', updateTimeline);
  window.removeEventListener('resize', updateTimeline);
}
function startTracking() {
  stopTracking();
  if (reducedMotion.matches) {
    timeline.classList.remove('tracking');
    timeline.style.removeProperty('--progress');
    return;
  }
  progress = 0;
  timeline.classList.add('tracking');
  timeline.style.setProperty('--progress', 0);
  window.addEventListener('scroll', updateTimeline, { passive: true });
  window.addEventListener('resize', updateTimeline);
  updateTimeline();
}
reducedMotion.addEventListener('change', startTracking);
startTracking();
