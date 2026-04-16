import '../styles/main.css';
import { concerts } from './concert.data.js';
import { bandMembers } from './band.data';

// =========================
// INIT
// =========================

document.addEventListener('DOMContentLoaded', () => {
  initMenu();
  initObserver();
  initConcerts();
  initBand();
  initForm();
});

// =========================
// MENU
// =========================

function initMenu() {
  const burger = document.getElementById('burger');
  const overlay = document.getElementById('overlay');
  const media = window.matchMedia('(min-width: 1024px)');

  const closeMenu = () => {
    burger.classList.remove('active');
    overlay.classList.remove('active');

    burger.setAttribute('aria-expanded', false);
    overlay.setAttribute('aria-hidden', true);
  };

  burger.addEventListener('click', () => {
    const isOpen = burger.classList.toggle('active');
    overlay.classList.toggle('active', isOpen);

    burger.setAttribute('aria-expanded', isOpen);
    overlay.setAttribute('aria-hidden', !isOpen);
  });

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeMenu();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });

  // close on desktop
  if (media.matches) closeMenu();

  media.addEventListener('change', (e) => {
    if (e.matches) closeMenu();
  });
}

// =========================
// OBSERVER (OPTIMIZED)
// =========================

function initObserver() {
  const sections = document.querySelectorAll('section[id]');
  let currentActive = null;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const id = entry.target.id;
        const newActive = document.querySelector(`a[href="#${id}"]`);

        if (currentActive === newActive) return;

        currentActive?.classList.remove('active');
        newActive?.classList.add('active');

        currentActive = newActive;
      });
    },
    {
      threshold: 0.3,
      rootMargin: '-74px 0px -50% 0px',
    }
  );

  sections.forEach((section) => observer.observe(section));
}

// =========================
// CONCERTS
// =========================

function initConcerts() {
  const tbody = document.querySelector('.concert-table tbody');
  const cardContainer = document.querySelector('.concert-cards');

  if (!tbody || !cardContainer) return;

  const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleString('uk-UA', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

  // cards
  const cardsHTML = concerts
    .map(
      (c) => `
      <div
        class="concert-card"
        data-id="${c.id}"
        role="article"
        aria-labelledby="concert-title-${c.id}"
      >
        <div class="concert-card-top">
          <h3 id="concert-title-${c.id}">
            ${c.city} — ${c.venue}
          </h3>

          <span aria-label="Дата концерту">
            ${formatDate(c.date)}
          </span>
        </div>

        <div class="concert-card-info">
          <span aria-label="Кількість доступних місць">
            Місць: ${c.seats}
          </span>
        </div>

        <button
          class="concert-card-btn"
          aria-label="Замовити квиток на концерт у ${c.city}, ${c.venue}"
        >
          Замовити квиток
        </button>
      </div>
    `
    )
    .join('');

  cardContainer.innerHTML = cardsHTML;

  // table
  const rowsHTML = concerts
    .map(
      (c) => `
      <tr data-id="${c.id}">
        <td>${c.city} — ${c.venue}</td>
        <td>${c.seats}</td>
        <td>${formatDate(c.date)}</td>
        <td><button class="concert-card-btn" aria-label="Замовити квиток на концерт у ${c.city}, ${c.venue}"
>Замовити квиток</button></td>
      </tr>
    `
    )
    .join('');

  tbody.innerHTML = rowsHTML;

  // event delegation
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.concert-card-btn');
    if (!btn) return;

    const parent = btn.closest('[data-id]');
    if (!parent) return;

    console.log('Замовити квиток:', parent.dataset.id);
  });
}

// =========================
// BAND
// =========================

function initBand() {
  const bandList = document.querySelector('.band-list');
  if (!bandList) return;

  const bandHTML = bandMembers
    .map(
      (m) => `
    <li class="band-card">
      <div class="band-card-img">
        <img
          src="${m.img.medium}"
          srcset="${m.img.small} 400w, ${m.img.medium} 800w"
          sizes="(max-width: 768px) 100vw, 300px"
          alt="${m.name} — ${m.role}"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div class="band-card-overlay">
        <p>${m.bio}</p>
      </div>

      <div class="band-card-info">
        <p>${m.name} — ${m.role}</p>
      </div>
    </li>
  `
    )
    .join('');

  bandList.innerHTML = bandHTML;
}

// =========================
// FORM
// =========================

function initForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const btn = form.querySelector('.contact-btn');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    btn.textContent = 'Відправка...';
    btn.disabled = true;

    const formData = new FormData(form);

    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      message: formData.get('message'),
    };

    // fake send
    setTimeout(() => {
      alert('Повідомлення успішно відправлено!');

      form.reset();
      btn.textContent = 'Відправити';
      btn.disabled = false;
    }, 800);
  });
}

// MODAl

function openModal(concert) {
  const modal = document.getElementById('modal');

  modal.classList.add('active');
  modal.setAttribute('aria-hidden', 'false');

  modal.querySelector('.modal-title').textContent =
    `${concert.city} — ${concert.venue}`;

  modal.querySelector('.modal-date').textContent = new Date(
    concert.date
  ).toLocaleString('uk-UA');

  modal.querySelector('input[name="concertId"]').value = concert.id;
}

document.addEventListener('click', (e) => {
  const btn = e.target.closest('.concert-card-btn');
  if (!btn) return;

  const parent = btn.closest('[data-id]');
  if (!parent) return;

  const id = parent.dataset.id;
  const concert = concerts.find((c) => c.id == id);

  openModal(concert);
});

const modal = document.getElementById('modal');

function closeModal() {
  modal.classList.remove('active');
  modal.setAttribute('aria-hidden', 'true');
}

modal.querySelector('.modal-close').addEventListener('click', closeModal);

modal.querySelector('.modal-backdrop').addEventListener('click', closeModal);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});
