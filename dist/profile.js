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

const tacticalModels = [
  {
    id: 'attacking',
    interval: 7300,
    frames: [
      [
        { after: 0, ball: [14.5, 61], players: [[145,30],[145,70],[145,110],[145,150],[300,65],[300,115],[475,90],[700,25],[700,155],[850,90]] },
        { after: 1400, ball: [39, 50], players: [[380,18],[180,40],[180,140],[120,90],[390,90],[430,65],[500,90],[730,25],[730,155],[850,90]] },
        { after: 3100, ball: [52.5, 36], players: [[430,18],[180,40],[180,140],[120,90],[390,90],[470,65],[525,65],[740,25],[740,155],[870,90]] }
      ],
      [
        { after: 0, ball: [52.5, 36], players: [[430,18],[180,40],[180,140],[120,90],[390,90],[470,65],[525,65],[740,25],[740,155],[870,90]] },
        { after: 800, ball: [62, 36], players: [[650,12],[180,40],[180,140],[120,90],[390,90],[450,65],[610,90],[620,65],[620,115],[810,90]] },
        { after: 1600, ball: [64, 50], players: [[710,12],[180,40],[180,140],[120,90],[390,90],[500,70],[640,90],[635,60],[635,120],[830,90]] },
        { after: 2450, ball: [75, 72], players: [[780,12],[180,40],[180,140],[120,90],[390,90],[520,70],[675,90],[665,55],[750,130],[850,90]] }
      ],
      [
        { after: 0, ball: [75, 72], players: [[780,12],[180,40],[180,140],[120,90],[390,90],[520,70],[675,90],[665,55],[750,130],[850,90]] },
        { after: 1100, ball: [85, 17], players: [[850,15],[180,40],[180,140],[120,90],[390,90],[520,70],[820,75],[820,30],[820,145],[900,90]] },
        { after: 2800, ball: [91, 50], players: [[900,15],[180,40],[180,140],[120,90],[390,90],[560,65],[850,58],[880,35],[870,140],[925,90]] },
        { after: 4300, ball: [98, 50], players: [[930,15],[180,40],[180,140],[120,90],[390,90],[600,65],[860,55],[890,30],[890,150],[970,90]] }
      ]
    ]
  },
  {
    id: 'defending',
    interval: 4600,
    ballPositions: [[24, 50], [20.5, 50], [9, 28]],
    opponentPositions: [[240,90],[205,90],[90,50]],
    playerPositions: [
      [[410,60],[410,120],[560,35],[560,72],[560,108],[560,145],[710,35],[710,72],[710,108],[710,145],[850,90]],
      [[345,65],[345,115],[480,38],[480,72],[480,108],[480,142],[625,38],[625,72],[625,108],[625,142],[850,90]],
      [[280,50],[310,120],[400,35],[430,72],[430,108],[400,145],[570,35],[590,72],[590,108],[570,145],[850,90]]
    ]
  }
];
const phaseMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

tacticalModels.forEach(model => {
  const section = document.getElementById(model.id);
  const diagram = section.querySelector('.phase-visual');
  const phases = [...section.querySelectorAll('[data-tactical-phase]')];
  const players = [...diagram.querySelectorAll('.attack-players circle, .defense-players circle')];
  const zones = [...diagram.querySelectorAll('[data-phase-zone]')];
  const opponent = diagram.querySelector('.opponent-player');
  let activePhase = -1;
  let timer;
  let frameTimers = [];
  let pointerPaused = false;
  let focusPaused = false;

  function clearFrameTimers() {
    frameTimers.forEach(window.clearTimeout);
    frameTimers = [];
  }

  function applyFrame(frame) {
    frame.players.forEach(([x, y], playerIndex) => {
      players[playerIndex].setAttribute('cx', x);
      players[playerIndex].setAttribute('cy', y);
    });
    if (frame.opponent && opponent) {
      const [x, y] = frame.opponent;
      opponent.setAttribute('cx', x);
      opponent.setAttribute('cy', y);
    }
    diagram.style.setProperty('--ball-x', `${frame.ball[0]}%`);
    diagram.style.setProperty('--ball-y', `${frame.ball[1]}%`);
  }

  function showPhase(index) {
    clearFrameTimers();
    activePhase = index;
    const phaseName = phases[index].dataset.tacticalPhase;
    phases.forEach((phase, phaseIndex) => {
      const active = phaseIndex === activePhase;
      phase.classList.toggle('is-current', active);
      if (active) phase.setAttribute('aria-current', 'step');
      else phase.removeAttribute('aria-current');
    });
    zones.forEach(zone => zone.classList.toggle('is-current', zone.dataset.phaseZone === phaseName));
    const frames = model.frames?.[index];
    if (frames) {
      applyFrame(frames[0]);
      if (!phaseMotion.matches) {
        frames.slice(1).forEach(frame => {
          frameTimers.push(window.setTimeout(() => applyFrame(frame), frame.after));
        });
      }
    } else {
      applyFrame({
        ball: model.ballPositions[index],
        players: model.playerPositions[index],
        opponent: model.opponentPositions?.[index]
      });
    }
  }

  function stop() {
    window.clearInterval(timer);
    timer = undefined;
    clearFrameTimers();
  }

  function sync() {
    if (phaseMotion.matches || document.hidden || section.hidden || pointerPaused || focusPaused) {
      stop();
      if (activePhase < 0) showPhase(0);
      return;
    }
    if (timer) return;
    if (activePhase < 0) showPhase(0);
    timer = window.setInterval(() => showPhase((activePhase + 1) % phases.length), model.interval);
  }

  phases.forEach((phase, index) => {
    phase.addEventListener('pointerenter', () => {
      pointerPaused = true;
      stop();
      showPhase(index);
    });
    phase.addEventListener('pointerleave', () => {
      pointerPaused = false;
      sync();
    });
    phase.addEventListener('focusin', () => {
      focusPaused = true;
      stop();
      showPhase(index);
    });
    phase.addEventListener('focusout', event => {
      if (!phase.contains(event.relatedTarget)) {
        focusPaused = false;
        sync();
      }
    });
  });
  window.addEventListener('hashchange', sync);
  document.addEventListener('visibilitychange', sync);
  phaseMotion.addEventListener('change', sync);
  showPhase(0);
  sync();
});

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

const profileGallery = document.querySelector('.profile-photo');

if (profileGallery) {
  const slides = [...profileGallery.querySelectorAll('.profile-photo-slide')];
  const caption = profileGallery.querySelector('.profile-photo-caption');
  const toggle = profileGallery.querySelector('.profile-photo-switch');
  let activeSlide = Math.max(0, slides.findIndex(slide => slide.classList.contains('is-active')));

  function showProfilePhoto(index) {
    activeSlide = index;
    slides.forEach((slide, slideIndex) => {
      const active = slideIndex === activeSlide;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', String(!active));
    });
    const language = document.documentElement.lang;
    caption.textContent = window.siteSlideshow?.profileCaptions[language]?.[activeSlide] || window.siteSlideshow?.profileCaptions.en[activeSlide];
  }

  toggle.addEventListener('click', () => showProfilePhoto((activeSlide + 1) % slides.length));
  window.addEventListener('site-language-change', () => {
    const language = document.documentElement.lang;
    caption.textContent = window.siteSlideshow?.profileCaptions[language]?.[activeSlide] || window.siteSlideshow?.profileCaptions.en[activeSlide];
  });
  showProfilePhoto(activeSlide);
}
