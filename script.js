// 1) Mobile menu
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');

function closeMenu() {
    nav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
}

menuBtn.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', isOpen);
    menuBtn.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));

// 2) Typing effect in the hero
const typedEl = document.getElementById('typed');
const words = ['Front End Developer', 'Web Designer', 'HTML, CSS & JS'];
let wordIndex = 0, charIndex = 0, deleting = false;

function type() {
    const word = words[wordIndex];
    charIndex += deleting ? -1 : 1;
    typedEl.textContent = word.slice(0, charIndex);

    let delay = deleting ? 50 : 100;
    if (!deleting && charIndex === word.length) {
        deleting = true;
        delay = 1500;
    } else if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        delay = 400;
    }
    setTimeout(type, delay);
}
typedEl.textContent = '';
type();

// 3) Header style, back-to-top button
const header = document.querySelector('header');
const backTop = document.getElementById('backTop');

window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
    backTop.classList.toggle('show', window.scrollY > 500);
});
backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// 4) Highlight the current section in the navigation
const navLinks = nav.querySelectorAll('a');
const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navLinks.forEach(link => {
                link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
            });
        }
    });
}, { rootMargin: '-50% 0px -50% 0px' });
document.querySelectorAll('section[id]').forEach(sec => sectionObserver.observe(sec));

// 5) Reveal cards while scrolling
const revealItems = document.querySelectorAll('.card, .project-card');
revealItems.forEach(item => item.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });
revealItems.forEach(item => revealObserver.observe(item));

// 6) Project details popup
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modalImg');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalTech = document.getElementById('modalTech');

function openModal(card) {
    const img = card.querySelector('img');
    modalImg.src = img.src;
    modalImg.alt = img.alt;
    modalTitle.textContent = card.querySelector('.project-title span').textContent;
    modalDesc.textContent = card.dataset.desc;
    modalTech.textContent = card.dataset.tech;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
}

document.querySelectorAll('.moreditals').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        openModal(link.closest('.project-card'));
    });
});
document.getElementById('modalClose').addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// 7) Contact form validation
const form = document.getElementById('contactForm');
const success = document.getElementById('formSuccess');

function setError(id, message) {
    document.getElementById(id + 'Error').textContent = message;
    document.getElementById(id).classList.toggle('invalid', message !== '');
    return message === '';
}

form.addEventListener('submit', e => {
    e.preventDefault();
    success.textContent = '';

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const okName = setError('name', name.length < 2 ? 'Please enter your name.' : '');
    const okEmail = setError('email', emailPattern.test(email) ? '' : 'Please enter a valid email.');
    const okMessage = setError('message', message.length < 10 ? 'Message must be at least 10 characters.' : '');

    if (okName && okEmail && okMessage) {
        success.textContent = 'Thanks ' + name + '! Your message was sent.';
        form.reset();
    }
});
