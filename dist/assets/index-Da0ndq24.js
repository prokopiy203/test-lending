var e=(e,t)=>()=>(e&&(t=e(e=0)),t),t=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var n=e((()=>{})),r,i=e((()=>{r=[{id:1,city:`Київ`,venue:`Docker-G Pub`,seats:250,date:`2025-10-25T19:00:00`},{id:2,city:`Львів`,venue:`!FESTrepublic`,seats:400,date:`2025-11-01T20:00:00`},{id:3,city:`Одеса`,venue:`Зелений театр`,seats:700,date:`2025-11-09T19:30:00`},{id:4,city:`Харків`,venue:`ArtZavod`,seats:500,date:`2025-11-16T19:30:00`}]})),a,o=e((()=>{a=[{id:1,name:`Максим`,role:`гітара`,img:{small:`/assets/band/guitar-mobile.webp`,medium:`/assets/band/guitar-laptop.webp`},bio:`Потужні рифи та енергія сцени.`},{id:2,name:`Олена`,role:`вокал`,img:{small:`/assets/band/vocalist-mobile.webp`,medium:`/assets/band/vocalist-laptop.webp`},bio:`Голос, що пробирає до мурашок.`},{id:3,name:`Тарас`,role:`барабани`,img:{small:`/assets/band/drummer-mobile.webp`,medium:`/assets/band/drummer-laptop.webp`},bio:`Ритм, що качає натовп.`}]}));t((()=>{n(),i(),o(),document.addEventListener(`DOMContentLoaded`,()=>{e(),t(),s(),c(),l()});function e(){let e=document.getElementById(`burger`),t=document.getElementById(`overlay`),n=window.matchMedia(`(min-width: 1024px)`),r=()=>{e.classList.remove(`active`),t.classList.remove(`active`),e.setAttribute(`aria-expanded`,!1),t.setAttribute(`aria-hidden`,!0)};e.addEventListener(`click`,()=>{let n=e.classList.toggle(`active`);t.classList.toggle(`active`,n),e.setAttribute(`aria-expanded`,n),t.setAttribute(`aria-hidden`,!n)}),t.addEventListener(`click`,e=>{e.target===t&&r()}),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&r()}),n.matches&&r(),n.addEventListener(`change`,e=>{e.matches&&r()})}function t(){let e=document.querySelectorAll(`section[id]`),t=null,n=new IntersectionObserver(e=>{e.forEach(e=>{if(!e.isIntersecting)return;let n=e.target.id,r=document.querySelector(`a[href="#${n}"]`);t!==r&&(t?.classList.remove(`active`),r?.classList.add(`active`),t=r)})},{threshold:.3,rootMargin:`-74px 0px -50% 0px`});e.forEach(e=>n.observe(e))}function s(){let e=document.querySelector(`.concert-table tbody`),t=document.querySelector(`.concert-cards`);if(!e||!t)return;let n=e=>new Date(e).toLocaleString(`uk-UA`,{day:`2-digit`,month:`2-digit`,year:`numeric`,hour:`2-digit`,minute:`2-digit`});t.innerHTML=r.map(e=>`
      <div
        class="concert-card"
        data-id="${e.id}"
        role="article"
        aria-labelledby="concert-title-${e.id}"
      >
        <div class="concert-card-top">
          <h3 id="concert-title-${e.id}">
            ${e.city} — ${e.venue}
          </h3>

          <span aria-label="Дата концерту">
            ${n(e.date)}
          </span>
        </div>

        <div class="concert-card-info">
          <span aria-label="Кількість доступних місць">
            Місць: ${e.seats}
          </span>
        </div>

        <button
          class="concert-card-btn"
          aria-label="Замовити квиток на концерт у ${e.city}, ${e.venue}"
        >
          Замовити квиток
        </button>
      </div>
    `).join(``),e.innerHTML=r.map(e=>`
      <tr data-id="${e.id}">
        <td>${e.city} — ${e.venue}</td>
        <td>${e.seats}</td>
        <td>${n(e.date)}</td>
        <td><button class="concert-card-btn" aria-label="Замовити квиток на концерт у ${e.city}, ${e.venue}"
>Замовити квиток</button></td>
      </tr>
    `).join(``),document.addEventListener(`click`,e=>{let t=e.target.closest(`.concert-card-btn`);if(!t)return;let n=t.closest(`[data-id]`);n&&console.log(`Замовити квиток:`,n.dataset.id)})}function c(){let e=document.querySelector(`.band-list`);e&&(e.innerHTML=a.map(e=>`
    <li class="band-card">
      <div class="band-card-img">
        <img
          src="${e.img.medium}"
          srcset="${e.img.small} 400w, ${e.img.medium} 800w"
          sizes="(max-width: 768px) 100vw, 300px"
          alt="${e.name} — ${e.role}"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div class="band-card-overlay">
        <p>${e.bio}</p>
      </div>

      <div class="band-card-info">
        <p>${e.name} — ${e.role}</p>
      </div>
    </li>
  `).join(``))}function l(){let e=document.getElementById(`contact-form`);if(!e)return;let t=e.querySelector(`.contact-btn`);e.addEventListener(`submit`,n=>{n.preventDefault(),t.textContent=`Відправка...`,t.disabled=!0;let r=new FormData(e);r.get(`name`),r.get(`email`),r.get(`message`),setTimeout(()=>{alert(`Повідомлення успішно відправлено!`),e.reset(),t.textContent=`Відправити`,t.disabled=!1},800)})}function u(e){let t=document.getElementById(`modal`);t.classList.add(`active`),t.setAttribute(`aria-hidden`,`false`),t.querySelector(`.modal-title`).textContent=`${e.city} — ${e.venue}`,t.querySelector(`.modal-date`).textContent=new Date(e.date).toLocaleString(`uk-UA`),t.querySelector(`input[name="concertId"]`).value=e.id}document.addEventListener(`click`,e=>{let t=e.target.closest(`.concert-card-btn`);if(!t)return;let n=t.closest(`[data-id]`);if(!n)return;let i=n.dataset.id;u(r.find(e=>e.id==i))});var d=document.getElementById(`modal`);function f(){d.classList.remove(`active`),d.setAttribute(`aria-hidden`,`true`)}d.querySelector(`.modal-close`).addEventListener(`click`,f),d.querySelector(`.modal-backdrop`).addEventListener(`click`,f),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&f()})}))();