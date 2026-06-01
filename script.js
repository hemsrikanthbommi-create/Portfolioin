// script.js - interactive behaviors: theme, typing, animations, form validation
document.addEventListener('DOMContentLoaded', () => {
  // Theme toggle with persistence
  const themeToggle = document.getElementById('theme-toggle');
  const stored = localStorage.getItem('theme');
  if (stored === 'light') document.documentElement.classList.add('light');
  function updateToggle() { themeToggle.textContent = document.documentElement.classList.contains('light') ? '🌞' : '🌙'; }
  updateToggle();
  themeToggle.addEventListener('click', () => {
    document.documentElement.classList.toggle('light');
    localStorage.setItem('theme', document.documentElement.classList.contains('light') ? 'light' : 'dark');
    updateToggle();
  });

  // Smooth nav active link behavior
  document.querySelectorAll('nav a').forEach(a => a.addEventListener('click', (e) => {
    // close any mobile nav later if added
  }));

  // Typing animation (looping)
  const typingEl = document.getElementById('typing');
  const words = ['Web Applications', 'Full-Stack Solutions', 'Responsive Interfaces', 'APIs & Backends'];
  let w=0, i=0, forward=true;
  function tick(){
    const word = words[w];
    if(forward){
      typingEl.textContent = word.slice(0,++i);
      if(i === word.length){ forward=false; setTimeout(tick,1000); return; }
    } else {
      typingEl.textContent = word.slice(0, --i);
      if(i===0){ forward=true; w = (w+1)%words.length; }
    }
    setTimeout(tick, forward ? 80 : 40);
  }
  tick();

  // Skill bars animate when in view
  const bars = document.querySelectorAll('.bar');
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        const fill = entry.target.querySelector('.fill');
        const pct = entry.target.getAttribute('data-percent') || 80;
        fill.style.width = pct + '%';
        io.unobserve(entry.target);
      }
    });
  }, {threshold:0.4});
  bars.forEach(b=>io.observe(b));

  // Scroll-to-top button
  const scrollTopBtn = document.getElementById('scroll-top');
  window.addEventListener('scroll', () => {
    if(window.scrollY > 400) scrollTopBtn.style.display = 'block'; else scrollTopBtn.style.display = 'none';
  });
  scrollTopBtn.addEventListener('click', ()=> window.scrollTo({top:0,behavior:'smooth'}));

  // Contact form validation (client-side, demo)
  const form = document.getElementById('contact-form');
  const msg = document.getElementById('form-msg');
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    if(!name || !email || !message){
      msg.textContent = 'Please fill in all fields.'; msg.style.color = 'var(--accent1)'; return;
    }
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
      msg.textContent = 'Please enter a valid email.'; msg.style.color = 'var(--accent1)'; return;
    }
    // Demo: replace with actual submission (e.g., fetch to API)
    msg.textContent = 'Thanks — your message has been received.'; msg.style.color = 'var(--accent2)';
    form.reset();
  });

  // Animate project cards on intersection
  const projectCards = document.querySelectorAll('.project-card');
  const pcObs = new IntersectionObserver(entries => {
    entries.forEach(en=>{ if(en.isIntersecting){ en.target.style.transform='translateY(0)'; en.target.style.opacity=1; pcObs.unobserve(en.target);} });
  },{threshold:0.2});
  projectCards.forEach(c=>{ c.style.transform='translateY(20px)'; c.style.opacity=0; pcObs.observe(c); });
});
