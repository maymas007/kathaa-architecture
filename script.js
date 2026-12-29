const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const studioName = 'Kathaa Architects';
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealObserver = 'IntersectionObserver' in window && !prefersReducedMotion
 ? new IntersectionObserver(entries => {
  entries.forEach(entry => {
   if (entry.isIntersecting) {
    entry.target.classList.add('is-visible');
    revealObserver.unobserve(entry.target);
   }
  });
 }, {threshold:0.12, rootMargin:'0px 0px -40px 0px'})
 : null;
const projects=[
 {id:1,title:'Hillside House',ne:'पहाडी घर',category:'Residential',location:'Dhulikhel, Nepal',year:'2025',image:'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85'},
 {id:2,title:'Courtyard Residence',ne:'आँगन आवास',category:'Residential',location:'Patan, Nepal',year:'2024',image:'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85'},
 {id:3,title:'Earth & Timber',ne:'माटो र काठ',category:'Hospitality',location:'Bandipur, Nepal',year:'2024',image:'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85'},
 {id:4,title:'Studio Courtyard',ne:'स्टुडियो आँगन',category:'Workspace',location:'Kathmandu, Nepal',year:'2023',image:'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1400&q=85'}
];
$$('[data-grid]').forEach(grid => {
 grid.innerHTML = projects.map(project => `
  <a href="#project-${project.id}" class="project-card">
   <figure class="image-container">
    <img src="${project.image}" alt="${project.title} exterior" loading="lazy">
    <span class="project-index">0${project.id}</span>
   </figure>
   <div class="project-meta">
    <h3>${project.title}</h3>
    <p>${project.category} / ${project.location}</p>
   </div>
  </a>`).join('');
});

function observeScrollReveals() {
 const targets = $$('.view.on .hero, .view.on section, .view.on .project-card, .view.on .project-hero, .view.on .project-gallery, .cta, .site-footer');
 let projectCardIndex = 0;
 targets.forEach(element => {
  if (element.classList.contains('scroll-reveal')) return;
  element.classList.add('scroll-reveal');
  if (element.classList.contains('project-card')) {
   element.style.setProperty('--reveal-delay', `${projectCardIndex++ * 90}ms`);
  }
  if (revealObserver) revealObserver.observe(element);
  else element.classList.add('is-visible');
 });
}

function route() {
 const hash = location.hash.slice(1) || 'home';
 const projectMatch = hash.match(/^project-([1-4])$/);
 const id = projectMatch ? 'project'
  : (document.getElementById(hash)?.classList.contains('view') ? hash : 'home');

 $$('.view').forEach(view => view.classList.toggle('on', view.id === id));
 observeScrollReveals();
 $$('.navigation__link').forEach(link => {
  const active = link.hash === '#' + (projectMatch ? 'projects' : id);
  link.toggleAttribute('aria-current', active);
 });

 if (projectMatch) {
  const project = projects[Number(projectMatch[1]) - 1];
  $('#ptitle').textContent = project.title;
  $('#pa').src = project.image;
  $('#pa').alt = project.title + ' architectural view';
  $('#pcaption').textContent = `${project.location} — ${project.category} — ${project.year}`;
 }

 const nav = $('#main-nav');
 nav.classList.remove('open');
 $('#menu').setAttribute('aria-expanded', 'false');

 if (id === 'project' && projectMatch) {
  document.title = `${projects[Number(projectMatch[1]) - 1].title} — ${studioName}`;
 } else if (id === 'home') {
  document.title = `${studioName} — Architecture in Bhaktapur, Nepal`;
 } else {
  document.title = `${id[0].toUpperCase() + id.slice(1)} — ${studioName}`;
 }
 window.scrollTo(0, 0);
}

addEventListener('hashchange', route);
route();

$('#menu').onclick = event => {
 const open = $('#main-nav').classList.toggle('open');
 event.currentTarget.setAttribute('aria-expanded', String(open));
};

addEventListener('keydown', event => {
 if (event.key === 'Escape' && $('#main-nav').classList.contains('open')) {
  $('#main-nav').classList.remove('open');
  $('#menu').setAttribute('aria-expanded', 'false');
  $('#menu').focus();
 }
});

let ne = false;
$$('[data-ne]').forEach(element => {
 element.dataset.en = element.textContent;
});
$('#lang').onclick = () => {
 ne = !ne;
 document.documentElement.lang = ne ? 'ne' : 'en';
 $$('[data-ne]').forEach(element => {
  element.textContent = ne ? element.dataset.ne : element.dataset.en;
 });
 $('#lang').textContent = ne ? 'English' : 'नेपाली';
};

$('#f').onsubmit = event => {
 event.preventDefault();
 let firstInvalid = null;

 [...event.currentTarget.elements].filter(element => element.name).forEach(element => {
  const valid = element.checkValidity() && (!element.required || element.value.trim());
  element.setAttribute('aria-invalid', String(!valid));
  element.parentNode.querySelector('.err')?.remove();

  if (!valid) {
   const message = element.type === 'email'
    ? 'Enter a valid email address.'
    : 'Fill in this field.';
   element.insertAdjacentHTML('afterend', `<span class="err">${message}</span>`);
   firstInvalid ||= element;
  }
 });

 $('#status').textContent = firstInvalid
  ? 'Some fields need attention.'
  : 'Your details are complete, but nothing has been sent. This form is not yet connected to an inbox.';
 firstInvalid?.focus();
};
