import { mkdirSync, cpSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import projects from './src/projects.mjs';
import credentials from './src/credentials.mjs';

process.chdir(fileURLToPath(new URL('.', import.meta.url)));
const origin = 'https://thamizhselvan-gopi.vercel.app';
const github = 'https://github.com/thamizhselvan07';
const read = name => readFileSync('src/' + name + '.html', 'utf8');
const write = (file, body) => writeFileSync('dist/' + file, body);
const icon = id => `<svg class="icon" aria-hidden="true"><use href="#${id}"/></svg>`;
const link = (url, text) => `<a class="sub-link" href="${url}">${text} ${icon('external')}</a>`;
const pages = [
  ['home', 'Home', 'Thamizhselvan Gopi, AI engineer and Python backend developer in Chennai. Browse projects, internships, technical skills and credentials.'],
  ['about', 'About', 'Meet Thamizhselvan Gopi, an AI and Data Science student from Kanchipuram studying at Chennai Institute of Technology.'],
  ['experience', 'Experience', 'Internships in backend engineering, machine learning and cybersecurity at Annular Technologies, Labmentix and Amroha Police.'],
  ['projects', 'Projects', 'Seven software projects covering bilingual AI, healthcare access, food rescue, education, product research, fitness and payments.'],
  ['skills', 'Skills', 'Programming languages, machine learning frameworks, backend services, database systems and developer tools.'],
  ['certificates', 'Certificates', 'Browse my certificates, completed courses and public badges in AI, data science, databases and cybersecurity.'],
  ['achievements', 'Achievements', 'Hackathon results, university competitions and coding profiles on LeetCode, CodeChef and HackerRank.'],
  ['contact', 'Contact', 'Contact Thamizhselvan Gopi about internships and collaborations in machine learning and backend development.']
].map(([key, label, description]) => ({key, label, description, path:key === 'home' ? '/' : '/' + key}));

function projectCard(p, index) {
  const code = github + '/' + p.repo;
  const action = p.demo
    ? `<a aria-label="${p.linkLabel || "Live demo"} of ${p.name}" href="${p.demo}">${p.linkLabel || "Live demo"} ${icon('external')}</a>`
    : `<button hidden data-dialog="${p.art}" aria-haspopup="dialog" aria-label="Project details for ${p.name}">Project details ${icon('arrow')}</button>`;
  const dialog = p.details ? `
    <dialog id="${p.art}" aria-labelledby="${p.art}-title">
      <div class="dialog-inner">
        <form method="dialog"><button aria-label="Close project details" autofocus>${icon('plus')}</button></form>
        <p class="eyebrow">${p.category}</p>
        <h2 id="${p.art}-title">${p.name}</h2>
        ${p.details.map(text => `<p>${text}</p>`).join('\n        ')}
        <div class="project-links">${link(code,'View on GitHub')}</div>
      </div>
    </dialog>` : '';
  return `
    <article class="project">
      <div class="art"><img src="/assets/${p.art}.svg" width="560" height="260" ${index > 2 ? 'loading="lazy"' : ''} alt=""></div>
      <div class="project-info">
        <p class="eyebrow">${p.category}</p>
        <h2>${p.name}</h2>
        <p>${p.description}</p>
        <p class="stack">${p.stack}</p>
        <div class="project-links">${action}
          <a href="${code}" aria-label="Code for ${p.name} on GitHub">${icon('github')} Code</a>
        </div>
      </div>${dialog}
    </article>`;
}

function credentialCard(c, index) {
  const badge = c.href
    ? `<img class="badge" src="${c.image}" referrerpolicy="no-referrer" alt="${c.name} badge" width="150" height="150" ${index > 2 ? 'loading="lazy"' : ''}>`
    : '';
  const action = c.href
    ? `<a class="sub-link" href="${c.href}" aria-label="View credential for ${c.name}">View credential ${icon('external')}</a>`
    : '<span class="course-note">Course completed</span>';
  return `
    <article class="credential" data-field="${c.field}">
      <div class="badge-art">
        <div class="course-cover" aria-hidden="true">${icon(c.illustration)}<span>${c.issuer}</span></div>
        ${badge}
      </div>
      <div class="credential-info">
        <p class="eyebrow">${c.issuer}</p>
        <h2>${c.name}</h2>
        <div class="credential-meta"><span class="date">${c.date}</span>${action}</div>
      </div>
    </article>`;
}

function content(page, index) {
  if (['contact','home'].includes(page.key)) return read(page.key);
  if (page.key === 'about') return '<section class="wrap section bio">' + read('about') + '</section>';
  const headings = {
    projects: 'Selected projects', skills: 'Technical skills',
    certificates: 'Certificates &amp; courses'
  };
  const heading = headings[page.key] || page.label;
  let meta = '';
  let body = '';
  if (page.key === 'projects') {
    meta = link(github + '?tab=repositories', 'All repositories');
    body = '<div class="projects">' + projects.map(projectCard).join('') + '</div>';
  } else if (page.key === 'certificates') {
    meta = link('https://www.credly.com/users/thamizhselvan-gopi', 'Credly profile');
    body = `
      <div class="filters" hidden>
        <div role="group" aria-label="Filter by subject">
          <button data-filter="all" aria-pressed="true">All</button>
          <button data-filter="AI" aria-pressed="false">AI &amp; ML</button>
          <button data-filter="Data" aria-pressed="false">Data</button>
          <button data-filter="Systems" aria-pressed="false">Security &amp; IoT</button>
        </div>
        <span role="status">${credentials.length} credentials</span>
      </div>
      <div class="cert-grid">${credentials.map(credentialCard).join('')}</div>`;
  } else {
    body = read(page.key);
  }
  return `
  <section class="wrap section">
    <div class="heading"><h1><span>0${index}</span>${heading}</h1>${meta}</div>
    ${body}
  </section>`;
}

rmSync('dist',{force:true,recursive:true});
mkdirSync('dist');
for (const file of ['assets','fonts','Thamizhselvan-Gopi-Resume.pdf','style.css','site.js']) {
  cpSync(file,'dist/' + file,{recursive:true});
}
const layout = read('layout');
const icons = read('icons');
pages.forEach((page, i) => {
  const next = pages[(i + 1) % pages.length];
  const navigation = pages.slice(0,-1).map(p =>
    `<a href="${p.path}"${page === p ? ' aria-current="page"' : ''}>${p.label}</a>`
  ).join('\n      ');
  const values = {
    ...page, url:origin + page.path, navigation, icons, body:content(page, i),
    title: i ? page.label + ' — Thamizhselvan Gopi' : 'Thamizhselvan Gopi — AI Engineer &amp; Backend Developer',
    next:next.path, nextLabel:next.label, contact:page.key==='contact'?'aria-current="page"':''
  };
  const html = layout.replace(/{{(\w+)}}/g, (_, key) => {
    if (!(key in values)) throw Error('Unknown layout field ' + key);
    return values[key];
  });
  write((i ? page.key : 'index') + '.html', html);
});
write('robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n');
write('sitemap.xml', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  pages.map(p => '  <url><loc>' + origin + p.path + '</loc></url>').join('\n') + '\n</urlset>\n');

// Responsive test frames exist only in non-production preview builds.
if (process.env.VERCEL_ENV === 'preview') {
  write('widths.css', 'body{display:flex;align-items:start;flex-wrap:wrap;gap:6px;background:#555}iframe{border:none}');
  write('widths.html', '<!doctype html><meta name="robots" content="noindex"><title>Responsive checks</title>' +
    '<link rel="stylesheet" href="/widths.css">' +
    [390,820,320,700,1024].map(w => '<iframe title="Width ' + w + '" width="' + w + '" height="844" src="/"></iframe>').join(''));
}
console.log('Built', pages.length, 'pages,', projects.length, 'projects and', credentials.length, 'credentials.');
