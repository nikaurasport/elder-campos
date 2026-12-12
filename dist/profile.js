const sections = [...document.querySelectorAll('main section')];
const names = ['Overview','Profile','Philosophy','Methodology','Game model','Attacking','Defending','Players','Honors','Contact'];
const nav = document.querySelector('nav');
function render(){
  const found = sections.findIndex(s => '#'+s.id === location.hash);
  const index = found < 0 ? 0 : found;
  sections.forEach((s,i) => {
    s.hidden = i !== index;
    if(i === index) nav.children[i].setAttribute('aria-current','page');
    else nav.children[i].removeAttribute('aria-current');
  });
  for(const [id,target] of [['prev',index-1],['next',index+1]]){
    const link = document.getElementById(id);
    link.setAttribute('aria-disabled', String(!sections[target]));
    if(sections[target]) link.href = '#'+sections[target].id;
    else link.removeAttribute('href');
  }
  document.querySelector('output').textContent = `${String(index+1).padStart(2,'0')} / ${String(sections.length).padStart(2,'0')}`;
  document.querySelectorAll('.progress i').forEach((dot,i) => dot.classList.toggle('active', i === index));
  const localizedNames = window.siteLanguageNames?.[document.documentElement.lang] || names;
  document.title = `${localizedNames[index]} · Elder Campos | AuraSport`;
  nav.children[index].scrollIntoView({block:'nearest',inline:'nearest'});
  window.scrollTo(0,0);
}
window.addEventListener('hashchange', render);
window.addEventListener('site-language-change', () => {
  const current = sections.findIndex(section => `#${section.id}` === location.hash);
  const index = current < 0 ? 0 : current;
  const localizedNames = window.siteLanguageNames?.[document.documentElement.lang] || names;
  document.title = `${localizedNames[index]} · Elder Campos | AuraSport`;
});
render();

const formationPicker = document.querySelector('#game-model .systems');
const tacticalBoard = document.querySelector('#game-model .tactical-board');

if (formationPicker && tacticalBoard) {
  const players = [...tacticalBoard.querySelectorAll('.pitch-lines b')];
  const labels = [...tacticalBoard.querySelectorAll('.board-label span')];
  const buttons = [...formationPicker.querySelectorAll('[data-formation]')];
  const layouts = {
    '4-3-3': [[17,15],[17,38],[17,62],[17,85],[49,25],[49,50],[49,75],[82,25],[82,50],[82,75]],
    '3-2-2-3': [[15,25],[15,50],[15,75],[37,38],[37,62],[57,38],[57,62],[82,25],[82,50],[82,75]],
    '4-2-4': [[17,15],[17,38],[17,62],[17,85],[48,38],[48,62],[82,15],[82,38],[82,62],[82,85]],
    '3-1-3-3': [[15,25],[15,50],[15,75],[37,50],[59,25],[59,50],[59,75],[82,25],[82,50],[82,75]],
    '3-1-2-4': [[15,25],[15,50],[15,75],[36,50],[57,38],[57,62],[82,15],[82,38],[82,62],[82,85]]
  };

  function selectFormation(name) {
    const positions = layouts[name];
    if (!positions) return;

    buttons.forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.formation === name));
    });

    players.forEach((player, index) => {
      player.style.left = `${positions[index][0]}%`;
      player.style.top = `${positions[index][1]}%`;
    });

    const groups = name.split('-');
    labels.forEach((label, index) => {
      label.textContent = groups[index] || '';
      label.hidden = index >= groups.length;
    });
    tacticalBoard.setAttribute('aria-label', `${name} attacking formation on a pitch`);
  }

  buttons.forEach(button => {
    button.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') selectFormation(button.dataset.formation);
    });
    button.addEventListener('focus', () => selectFormation(button.dataset.formation));
    button.addEventListener('click', () => selectFormation(button.dataset.formation));
  });
}

const heroSlideshow = document.querySelector('.coach-visual');

if (heroSlideshow) {
  const slides = [...heroSlideshow.querySelectorAll('.hero-slide')];
  const caption = heroSlideshow.querySelector('.hero-caption');
  const toggle = heroSlideshow.querySelector('.slideshow-toggle');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let activeSlide = Math.max(0, slides.findIndex(slide => slide.classList.contains('is-active')));
  let paused = false;
  let timer;

  function showSlide(index) {
    activeSlide = index;
    slides.forEach((slide, slideIndex) => {
      const active = slideIndex === activeSlide;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', String(!active));
    });
    const language = document.documentElement.lang;
    caption.textContent = window.siteSlideshow?.captions[language]?.[activeSlide] || window.siteSlideshow?.captions.en[activeSlide];
  }

  function stopSlideshow() {
    window.clearInterval(timer);
    timer = undefined;
  }

  function startSlideshow() {
    if (paused || reducedMotion.matches || document.hidden || document.querySelector('#home').hidden || timer) return;
    timer = window.setInterval(() => showSlide((activeSlide + 1) % slides.length), 5000);
  }

  function updateToggle() {
    toggle.setAttribute('aria-pressed', String(paused));
    toggle.querySelector('span').textContent = paused ? '▶' : 'Ⅱ';
    const action = paused ? 'resume' : 'pause';
    toggle.setAttribute('aria-label', window.siteSlideshow?.controls[document.documentElement.lang]?.[action] || window.siteSlideshow?.controls.en[action]);
  }

  toggle.addEventListener('click', () => {
    paused = !paused;
    updateToggle();
    if (paused) stopSlideshow();
    else startSlideshow();
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopSlideshow();
    else startSlideshow();
  });
  window.addEventListener('hashchange', () => {
    if (document.querySelector('#home').hidden) stopSlideshow();
    else startSlideshow();
  });
  reducedMotion.addEventListener('change', () => {
    toggle.hidden = reducedMotion.matches;
    if (reducedMotion.matches) stopSlideshow();
    else startSlideshow();
  });
  window.addEventListener('site-language-change', updateToggle);

  toggle.hidden = reducedMotion.matches;
  showSlide(activeSlide);
  updateToggle();
  startSlideshow();
}
