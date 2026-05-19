// FAQ simples 
console.log("Site psiquiatria carregado");

const nav = document.querySelector('.nav');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

const items = document.querySelectorAll('.faq-item');

items.forEach(item => {
  const button = item.querySelector('.faq-question');

  button.addEventListener('click', () => {
    item.classList.toggle('active');
  });
});

const cards = document.querySelectorAll('.info-card');

cards.forEach(card => {
  card.addEventListener('click', () => {
    card.classList.toggle('active');
  });
});