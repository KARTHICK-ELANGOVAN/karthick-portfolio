const q = selector => document.querySelector(selector);
const qAll = selector => Array.from(document.querySelectorAll(selector));

const menuToggle = q('.menu-toggle');
const nav = q('#nav');
if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    nav.classList.toggle('active');
    menuToggle.classList.toggle('active');

  
    const spans = menuToggle.querySelectorAll('span');
    if (menuToggle.classList.contains('active')) {
      spans[0].classList.add('rotate-45', 'translate-y-1');
      spans[1].classList.add('opacity-0');
      spans[2].classList.add('-rotate-45', '-translate-y-1');
    } else {
      spans[0].classList.remove('rotate-45', 'translate-y-1');
      spans[1].classList.remove('opacity-0');
      spans[2].classList.remove('-rotate-45', '-translate-y-1');
    }
  });

  const navLinks = qAll('#nav a');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('active');
      menuToggle.classList.remove('active');
      const spans = menuToggle.querySelectorAll('span');
      spans[0].classList.remove('rotate-45', 'translate-y-1');
      spans[1].classList.remove('opacity-0');
      spans[2].classList.remove('-rotate-45', '-translate-y-1');
    });
  });
}

const tabs = qAll('.tab-btn');
const containers = qAll('.resume-container');
const dots = qAll('.dot');
if (tabs.length && containers.length) {
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      containers.forEach(c => {
        c.classList.add('hidden');
        c.classList.remove('flex');
      });
      dots.forEach(d => d.classList.remove('active'));

      tab.classList.add('active');
      const targetId = tab.getAttribute('data-tab');
      if (targetId) {
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          targetEl.classList.remove('hidden');
          targetEl.classList.add('flex');
        }
      }
      if (dots[index]) {
        dots[index].classList.add('active');
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {

  const progressBars = document.querySelectorAll(".progress-bar");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        el.style.width = el.getAttribute("data-width");
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.4 });

  progressBars.forEach(bar => {
    bar.style.width = "0%";
    observer.observe(bar);
  });

});

const progresses = qAll('.progress');
const observerOptions = { root: null, rootMargin: '0px', threshold: 0.25 };


progresses.forEach(p => p.style.width = p.getAttribute('data-width') || '0%');


window.addEventListener('load', () => {
  progresses.forEach(p => {
    if (!p.style.width) p.style.width = p.getAttribute('data-width') || '0%';
  });
});
