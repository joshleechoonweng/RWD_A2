// Simple modal logic for project cards
const grid = document.getElementById('projectsGrid');
const modal = document.getElementById('projectModal');
const modalImg = document.getElementById('modalImg');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalClose = document.getElementById('modalClose');

// Mobile nav elements
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('main-nav');
const navClose = document.getElementById('navClose');

if (grid) {
  grid.addEventListener('click', (e) => {
    const card = e.target.closest('.project-card');
    if(!card) return;
    const img = card.dataset.img;
    const title = card.dataset.title;
    const desc = card.dataset.desc;
    if(img && title && desc) openModal(img,title,desc);
  });
}

// Mobile nav toggle behavior
if(navToggle && mainNav){
  navToggle.addEventListener('click', ()=>{
    const open = document.body.classList.toggle('nav-open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    mainNav.setAttribute('aria-hidden', open ? 'false' : 'true');
  });

  if(navClose){
    navClose.addEventListener('click', ()=>{
      document.body.classList.remove('nav-open');
      navToggle.setAttribute('aria-expanded','false');
      mainNav.setAttribute('aria-hidden','true');
    });
  }

  mainNav.addEventListener('click', (e)=>{
    if(e.target.tagName === 'A'){
      document.body.classList.remove('nav-open');
      navToggle.setAttribute('aria-expanded','false');
      mainNav.setAttribute('aria-hidden','true');
    }
  });

  window.addEventListener('keydown', (e)=>{
    if(e.key === 'Escape' && document.body.classList.contains('nav-open')){
      document.body.classList.remove('nav-open');
      navToggle.setAttribute('aria-expanded','false');
      mainNav.setAttribute('aria-hidden','true');
    }
  });
}

function openModal(img, title, desc){
  if(!modal) return;
  modalImg.src = img;
  modalImg.alt = title;
  modalTitle.textContent = title;
  modalDesc.textContent = desc;
  modal.setAttribute('aria-hidden','false');
  document.body.style.overflow = 'hidden';
}

function closeModal(){
  if(!modal) return;
  modal.setAttribute('aria-hidden','true');
  document.body.style.overflow = '';
}

if(modalClose) modalClose.addEventListener('click', closeModal);
if(modal) modal.addEventListener('click', (e)=>{ if(e.target === modal) closeModal(); });

window.addEventListener('keydown', (e)=>{ if(e.key === 'Escape' && modal && modal.getAttribute('aria-hidden') === 'false') closeModal(); });
