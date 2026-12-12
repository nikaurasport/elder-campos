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
  document.title = `${names[index]} · Elder Campos | AuraSport`;
  nav.children[index].scrollIntoView({block:'nearest',inline:'nearest'});
  window.scrollTo(0,0);
}
window.addEventListener('hashchange', render);
render();
