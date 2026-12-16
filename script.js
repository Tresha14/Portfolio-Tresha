// The order here is the order on the page. Only public repositories get links.
const projects = [
  {
    title: 'InterLens',
    category: 'ai',
    art: 'interview',
    tint: '#aabafa',
    summary:
      'A live interview copilot that connects spoken answers, pauses and visual cues to moments worth revisiting.',
    detail:
      'I co-developed InterLens with Aryan Gupta. We trained 11 models in PyTorch and combined signals from video, speech and transcripts. Interviewers can review suggested follow-ups and edit feedback before sharing it. The scoring models use synthetic data and still need validation on real interviews.',
    tech: ['PyTorch', 'FastAPI', 'Next.js', 'LiveKit'],
    repo: 'InterLens',
    prototype: 'minor_prjct',
  },
  {
    title: 'NexusAI',
    category: 'ai',
    art: 'nexus',
    tint: '#ffce8e',
    summary:
      'A chat assistant that understands everyday requests, looks up messages and sends email through Gmail.',
    detail:
      'I trained an intent classifier with TF-IDF and logistic regression to route requests. A Node.js service connects to Gmail through OAuth, sends progress updates over Socket.IO and passes the results to Gemini for a conversational reply.',
    tech: ['React', 'Node.js', 'scikit-learn', 'Gemini'],
    repo: 'NexusAI',
  },
  {
    title: 'NetSecure',
    category: 'security',
    art: 'shield',
    tint: '#9de1cb',
    summary:
      'A dashboard that brings network assessments, traffic insights and security reports into one place.',
    detail:
      'During my cybersecurity internship at Uptricks, I built a workspace for organising assessments by project. Teams can review findings, track background jobs and export reports as PDF or HTML. Celery and Redis handle long-running tasks while the dashboard stays responsive.',
    tech: ['FastAPI', 'React', 'PostgreSQL', 'Docker'],
    repo: 'Netsecure',
  },
  {
    title: 'RefineAI',
    category: 'ai',
    art: 'code',
    tint: '#d8c4fa',
    summary:
      'A code review tool that finds duplicate or unused code and suggests smaller, clearer revisions.',
    detail:
      'I combined Tree-sitter syntax trees with LLM-assisted rewriting and automated validation. A VS Code extension and GitHub pull request integration bring suggestions into the places developers already review code.',
    tech: ['Python', 'TypeScript', 'Tree-sitter', 'AWS'],
  },
  {
    title: 'FocusBuddy',
    category: 'web',
    art: 'timer',
    tint: '#fcae9f',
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
    art: 'tax',
    tint: '#f7dc7d',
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
    art: 'candidate',
    tint: '#a9d6fc',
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
    art: 'quest',
    tint: '#c5bafa',
    summary: 'A challenge platform where people complete quests, submit proof and earn rewards after review.',
    detail:
      'I built separate flows for participants and administrators. Participants follow progress on a leaderboard, while organisers create quests, review submissions and manage rewards.',
    tech: ['React', 'Tailwind CSS', 'Express', 'MongoDB'],
  },
  {
    title: 'Talent Connect Hub',
    category: 'web',
    art: 'talent',
    tint: '#bce5b1',
    summary:
      'A recruitment portal that brings employer requests and job applications into one hiring workflow.',
    detail:
      'Candidates can browse jobs and upload a resume, while employers can send hiring requests. The backend organises submissions and emails a daily summary to the recruitment team.',
    tech: ['React', 'TypeScript', 'Node.js', 'MongoDB'],
  },
  {
    title: 'User Behavior Analytics',
    category: 'web',
    art: 'analytics',
    tint: '#ffbfca',
    summary: 'An analytics dashboard that shows where users spend time and where they leave a product flow.',
    detail:
      'I connected interaction events to individual sessions and built funnel charts to compare feature usage. Teams can see which steps lose the most users and decide where to improve the experience.',
    tech: ['React', 'Express', 'MongoDB', 'Chart.js'],
  },
  {
    title: 'Web Vulnerability Scanner',
    category: 'security',
    art: 'audit',
    tint: '#abd6d8',
    summary:
      'A web security assessment project that groups findings by severity and creates readable HTML reports.',
    detail:
      'My Automated Web Vulnerability Scanner & Exploit Generator project focuses on documenting web application risks. It presents findings in terminal and HTML reports so developers can prioritise fixes.',
    tech: ['Python', 'Requests', 'BeautifulSoup'],
  },
  {
    title: 'Phishing Detection',
    category: 'security',
    art: 'phishing',
    tint: '#ffc49d',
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
const pageSize = 6;
const arrow = '<svg class="icon" aria-hidden="true"><use href="#arrow"/></svg>';

function art(project) {
  return `<span class="visual" aria-hidden="true" style="--tint:${project.tint}"><img src="art/${project.art}.svg" alt="" width="480" height="300" loading="lazy"></span>`;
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

const cards = projects.map((project) => {
  const card = document.createElement('button');
  card.className = 'card';
  card.setAttribute('aria-haspopup', 'dialog');
  card.innerHTML = `${art(project)}
    <span class="card-heading">${project.title}${arrow}</span>
    <span class="card-copy">${project.summary}</span>${tags(project)}`;
  card.onclick = () => openProject(project);
  gallery.append(card);
  return card;
});
function render(category, expanded = false) {
  let count = 0;
  cards.forEach((card, i) => {
    const match = category === 'all' || projects[i].category === category;
    card.hidden = !match || (!expanded && count >= pageSize);
    if (match) count++;
  });
  more.hidden = count <= pageSize;
  more.innerHTML =
    (expanded ? 'Show fewer projects' : `View all ${count} projects`) +
    '<svg class="icon" aria-hidden="true"><use href="#down"/></svg>';
  more.setAttribute('aria-expanded', String(expanded));
  document.querySelector('#result').textContent =
    `Showing ${expanded ? count : Math.min(count, pageSize)} of ${count} projects`;
}
for (const button of filters) {
  button.onclick = () => {
    filters.forEach((f) => f.setAttribute('aria-pressed', String(f === button)));
    render(button.dataset.filter);
  };
}
more.onclick = () => {
  const expand = more.getAttribute('aria-expanded') !== 'true';
  render(document.querySelector('.filters [aria-pressed="true"]').dataset.filter, expand);
  if (expand) {
    cards.filter((card) => !card.hidden)[pageSize].focus({ preventScroll: true });
  } else {
    document.querySelector('#projects').scrollIntoView();
    document.querySelector('.filters [aria-pressed="true"]').focus({ preventScroll: true });
  }
};
render('all');
