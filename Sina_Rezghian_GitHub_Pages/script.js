'use strict';
const menu=document.querySelector('.menu-toggle');
const nav=document.getElementById('navigation');
function closeMenu(){menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');nav.classList.remove('open');}
menu.addEventListener('click',()=>{if(menu.getAttribute('aria-expanded')==='true'){closeMenu();return;}menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Close navigation');nav.classList.add('open');});
nav.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const wasOpen=menu.getAttribute('aria-expanded')==='true';closeMenu();if(wasOpen)menu.focus();}});
window.matchMedia('(min-width: 761px)').addEventListener('change',closeMenu);
const links=[...nav.querySelectorAll('a')], sections=links.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);
const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting)links.forEach(l=>{const active=l.getAttribute('href')==='#'+entry.target.id;l.classList.toggle('active',active);if(active)l.setAttribute('aria-current','location');else l.removeAttribute('aria-current');})}},{rootMargin:'-18% 0px -65% 0px'});
sections.forEach(s=>observer.observe(s));
const copy=document.querySelector('.copy-email'), status=document.querySelector('.copy-status');
copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(copy.dataset.email);status.textContent='Email address copied.'}catch{status.textContent=copy.dataset.email;}});
