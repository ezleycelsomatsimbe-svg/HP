// Pequenos brilhos que respondem ao toque e revelação suave da carta.
const sparkleButton = document.getElementById('sparkleBtn');
let sparkleMode = false;

sparkleButton.addEventListener('click', () => {
  sparkleMode = !sparkleMode;
  sparkleButton.innerHTML = sparkleMode
    ? '✦ <span>estrelas acesas</span>'
    : '✧ <span>acender estrelas</span>';
  if (sparkleMode) {
    for (let i = 0; i < 18; i++) {
      setTimeout(() => createSparkle(
        Math.random() * window.innerWidth,
        Math.random() * window.innerHeight
      ), i * 90);
    }
  }
});

function createSparkle(x, y) {
  const star = document.createElement('span');
  star.className = 'sparkle';
  star.textContent = Math.random() > .5 ? '✦' : '✧';
  star.style.left = `${x}px`;
  star.style.top = `${y}px`;
  star.style.fontSize = `${10 + Math.random() * 15}px`;
  document.body.appendChild(star);
  star.addEventListener('animationend', () => star.remove());
}

document.addEventListener('pointerdown', (event) => {
  if (sparkleMode) createSparkle(event.clientX, event.clientY);
});

// As falas aparecem à medida que o visitante chega à carta.
const lines = document.querySelectorAll('.line');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

lines.forEach((line, index) => {
  line.style.transitionDelay = `${index * 100}ms`;
  observer.observe(line);
});

// Pequena animação de entrada para os elementos principais.
window.addEventListener('load', () => {
  document.querySelector('.hero-copy').animate(
    [{opacity: 0, transform: 'translateY(18px)'}, {opacity: 1, transform: 'translateY(0)'}],
    {duration: 1200, easing: 'ease-out', fill: 'both'}
  );
});
