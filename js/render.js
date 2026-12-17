/**
 * Safe DOM rendering from js/data.js (no innerHTML with dynamic data).
 */
import { PORTFOLIO_DATA } from './data.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function createExternalArrowIcon() {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('width', '14');
  svg.setAttribute('height', '14');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');

  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('d', 'M7 17L17 7M7 7h10v10');
  svg.appendChild(path);
  return svg;
}

function renderProfileAndHero() {
  const { profile } = PORTFOLIO_DATA;
  const brandName = document.getElementById('brand-name');
  const heroLocation = document.getElementById('hero-location');
  const heroName = document.getElementById('hero-name');
  const heroRole = document.getElementById('hero-role');
  const heroTagline = document.getElementById('hero-tagline');
  const resumeBtn = document.getElementById('hero-resume-btn');
  const heroSocials = document.getElementById('hero-socials');
  const footerName = document.getElementById('footer-name');
  const footerMeta = document.getElementById('footer-meta');
  const footerCopy = document.getElementById('footer-copyright');

  if (brandName) brandName.textContent = profile.name;
  if (heroLocation) heroLocation.textContent = profile.location;
  if (heroName) heroName.textContent = profile.name;
  if (heroRole) heroRole.textContent = profile.role;
  if (heroTagline) heroTagline.textContent = profile.tagline;
  if (resumeBtn) {
    resumeBtn.setAttribute('href', profile.resumePath);
    resumeBtn.setAttribute('download', profile.resumeDownloadName);
  }

  if (heroSocials) {
    heroSocials.replaceChildren();
    const links = [
      { label: 'GitHub', href: profile.github, external: true },
      { label: 'LinkedIn', href: profile.linkedin, external: true },
      { label: profile.email, href: `mailto:${profile.email}`, external: false },
    ];
    for (const item of links) {
      const a = el('a', 'social-link', item.label);
      a.href = item.href;
      if (item.external) {
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.appendChild(createExternalArrowIcon());
      }
      heroSocials.appendChild(a);
    }
  }

  if (footerName) footerName.textContent = profile.name;
  if (footerMeta) footerMeta.textContent = `${profile.role} · ${profile.location}`;
  if (footerCopy) footerCopy.textContent = `© ${new Date().getFullYear()} ${profile.name}`;
}

function renderAbout() {
  const { about } = PORTFOLIO_DATA;
  const prose = document.getElementById('about-paragraphs');
  const facts = document.getElementById('about-facts');
  const highlight = document.getElementById('about-highlight');

  if (prose) {
    prose.replaceChildren(...about.paragraphs.map((text) => el('p', '', text)));
  }

  if (facts) {
    facts.replaceChildren(
      ...about.facts.map((fact) => {
        const row = el('div', 'fact-row');
        row.append(el('dt', '', fact.label), el('dd', '', fact.value));
        return row;
      }),
    );
  }

  if (highlight) {
    highlight.replaceChildren(
      el('span', 'highlight-kicker', about.highlight.kicker),
      el('p', 'highlight-title', about.highlight.title),
      el('p', 'highlight-sub', about.highlight.subtitle),
    );
  }
}

function renderSkills() {
  const grid = document.getElementById('skills-grid');
  if (!grid) return;

  grid.replaceChildren(
    ...PORTFOLIO_DATA.skills.map((category) => {
      const card = el('article', 'skill-card reveal');
      const head = el('div', 'skill-card-head');
      head.append(
        el('h3', '', category.group),
        el('span', 'skill-count', String(category.items.length).padStart(2, '0')),
      );

      const list = el('ul', 'tag-list');
      list.setAttribute('aria-label', `${category.group} skills`);
      for (const skill of category.items) {
        list.appendChild(el('li', 'tag', skill));
      }

      card.append(head, list);
      return card;
    }),
  );
}

function createProjectCard(project) {
  const card = el('article', 'project-card reveal is-visible');

  const top = el('div', 'project-top');
  top.append(
    el('span', 'project-index', project.index),
    el('span', 'project-category', project.category),
  );

  const title = el('h3', 'project-title', project.title);

  const details = el('dl', 'project-details');

  const problemBlock = el('div', 'project-detail-block');
  problemBlock.append(el('dt', '', 'Problem Solved'), el('dd', '', project.problemSolved));

  const contribBlock = el('div', 'project-detail-block');
  contribBlock.append(el('dt', '', 'My Contribution'), el('dd', '', project.myContribution));

  const techBlock = el('div', 'project-detail-block');
  techBlock.append(el('dt', '', 'Tech Used'));
  const techDd = el('dd');
  const techList = el('ul', 'tag-list');
  techList.setAttribute('aria-label', `Technologies used in ${project.title}`);
  for (const item of project.tech) {
    techList.appendChild(el('li', 'tag tag-mono', item));
  }
  techDd.appendChild(techList);
  techBlock.appendChild(techDd);

  details.append(problemBlock, contribBlock, techBlock);

  const footer = el('div', 'project-footer');
  const ghLink = el('a', 'project-link', 'View on GitHub');
  ghLink.href = project.githubUrl;
  ghLink.target = '_blank';
  ghLink.rel = 'noopener noreferrer';
  ghLink.setAttribute('aria-label', `View ${project.title} source code on GitHub`);
  ghLink.appendChild(createExternalArrowIcon());

  footer.append(ghLink, el('span', 'project-scope', project.scope));
  card.append(top, title, details, footer);
  return card;
}

function renderProjects() {
  const filtersContainer = document.getElementById('project-filters');
  const grid = document.getElementById('projects-grid');
  if (!grid) return;

  let activeCategory = 'All';

  const drawGrid = () => {
    const items =
      activeCategory === 'All'
        ? PORTFOLIO_DATA.projects
        : PORTFOLIO_DATA.projects.filter((project) => project.category === activeCategory);
    grid.replaceChildren(...items.map(createProjectCard));
  };

  if (filtersContainer) {
    filtersContainer.replaceChildren(
      ...PORTFOLIO_DATA.projectCategories.map((category) => {
        const btn = el('button', 'filter-btn', category);
        btn.type = 'button';
        btn.setAttribute('aria-pressed', String(category === activeCategory));
        btn.addEventListener('click', () => {
          activeCategory = category;
          for (const child of filtersContainer.querySelectorAll('.filter-btn')) {
            child.setAttribute('aria-pressed', String(child.textContent === activeCategory));
          }
          drawGrid();
        });
        return btn;
      }),
    );
  }

  drawGrid();
}

function renderExperienceAndEducation() {
  const expList = document.getElementById('experience-list');
  const eduList = document.getElementById('education-list');
  const achList = document.getElementById('achievements-list');

  if (expList) {
    expList.replaceChildren(
      ...PORTFOLIO_DATA.experience.map((item) => {
        const li = el('li', 'timeline-item');
        li.append(
          el('p', 'timeline-period', item.period),
          el('h4', 'timeline-role', item.role),
          el('p', 'timeline-org', item.organization),
        );
        const ul = el('ul', 'timeline-bullets');
        for (const bullet of item.details) {
          ul.appendChild(el('li', '', bullet));
        }
        li.appendChild(ul);
        return li;
      }),
    );
  }

  if (eduList) {
    eduList.replaceChildren(
      ...PORTFOLIO_DATA.education.map((item) => {
        const li = el('li', 'timeline-item');
        li.append(
          el('p', 'timeline-period', item.period),
          el('h4', 'timeline-role', item.degree),
          el('p', 'timeline-org', `${item.institution} · ${item.location}`),
        );
        return li;
      }),
    );
  }

  if (achList) {
    achList.replaceChildren(
      ...PORTFOLIO_DATA.achievements.map((item) => {
        const li = el('li', 'achievement-card');
        li.append(
          el('span', 'achievement-badge', item.badge),
          el('h4', '', item.title),
          el('p', '', item.description),
        );
        return li;
      }),
    );
  }
}

function renderCertifications() {
  const grid = document.getElementById('certifications-grid');
  if (!grid) return;

  grid.replaceChildren(
    ...PORTFOLIO_DATA.certifications.map((cert) => {
      const li = el('li', 'cert-card reveal');
      li.append(
        el('span', 'cert-meta', cert.meta),
        el('h3', 'cert-title', cert.title),
        el('p', 'cert-issuer', cert.issuer),
      );
      return li;
    }),
  );
}

function renderContactCards() {
  const container = document.getElementById('contact-cards');
  if (!container) return;

  const { profile } = PORTFOLIO_DATA;
  const rows = [
    {
      label: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
      external: false,
      copyable: true,
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/parab-sanika',
      href: profile.linkedin,
      external: true,
      copyable: false,
    },
    {
      label: 'GitHub',
      value: 'github.com/leeshaparab1922-crypto',
      href: profile.github,
      external: true,
      copyable: false,
    },
    {
      label: 'Location',
      value: profile.location,
      href: null,
      external: false,
      copyable: false,
    },
  ];

  container.replaceChildren(
    ...rows.map((row) => {
      const card = el('div', 'contact-card');
      const left = el('div');
      left.append(el('p', 'contact-card-label', row.label));

      if (row.href) {
        const a = el('a', 'contact-card-value', row.value);
        a.href = row.href;
        if (row.external) {
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
        }
        left.appendChild(a);
      } else {
        left.appendChild(el('p', 'contact-card-value', row.value));
      }

      card.appendChild(left);

      if (row.copyable) {
        const copyBtn = el('button', 'copy-btn', 'Copy');
        copyBtn.type = 'button';
        copyBtn.setAttribute('aria-label', `Copy email address ${row.value}`);
        copyBtn.addEventListener('click', async () => {
          try {
            await navigator.clipboard.writeText(row.value);
            copyBtn.textContent = 'Copied!';
          } catch {
            copyBtn.textContent = 'Select email';
          }
          window.setTimeout(() => {
            copyBtn.textContent = 'Copy';
          }, 2000);
        });
        card.appendChild(copyBtn);
      }

      return card;
    }),
  );
}

export function renderPortfolio() {
  renderProfileAndHero();
  renderAbout();
  renderSkills();
  renderProjects();
  renderExperienceAndEducation();
  renderCertifications();
  renderContactCards();
}
