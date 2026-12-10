/* Associação Espaço Centelha – scripts */
(function () {
  'use strict';

  /* ===== CONFIGURAÇÃO =====
     Troque pelo número oficial do WhatsApp: 55 + DDD + número, só dígitos.
     Exemplo: '5583999998888' */
  var WHATSAPP_NUMERO = '5583999999999';
  var MSG_PADRAO = 'Olá! Vim pelo site e gostaria de mais informações sobre o Espaço Centelha.';

  // Links de WhatsApp
  document.querySelectorAll('.js-whatsapp').forEach(function (el) {
    var msg = el.getAttribute('data-msg') || MSG_PADRAO;
    el.href = 'https://wa.me/' + WHATSAPP_NUMERO + '?text=' + encodeURIComponent(msg);
  });

  // Armazenamento seguro (preferências do visitante)
  function load(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function save(key, val) { try { localStorage.setItem(key, val); } catch (e) {} }

  // ===== Tamanho da fonte =====
  var root = document.documentElement;
  var MIN = 90, MAX = 160, STEP = 10, BASE = 112.5;
  var size = parseFloat(load('centelha-fs')) || BASE;

  function applySize() {
    root.style.setProperty('--fs', size + '%');
    save('centelha-fs', size);
  }
  applySize();

  document.getElementById('font-inc').addEventListener('click', function () {
    size = Math.min(MAX, size + STEP); applySize();
  });
  document.getElementById('font-dec').addEventListener('click', function () {
    size = Math.max(MIN, size - STEP); applySize();
  });
  document.getElementById('font-reset').addEventListener('click', function () {
    size = BASE; applySize();
  });

  // ===== Alto contraste =====
  var contrastBtn = document.getElementById('contrast-toggle');
  function setContrast(on) {
    document.body.classList.toggle('high-contrast', on);
    contrastBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    save('centelha-hc', on ? '1' : '0');
  }
  setContrast(load('centelha-hc') === '1');
  contrastBtn.addEventListener('click', function () {
    setContrast(!document.body.classList.contains('high-contrast'));
  });

  // ===== Menu mobile =====
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('menu-principal');
  function closeMenu() {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }
  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeMenu); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) { closeMenu(); toggle.focus(); }
  });

  // Menu compacto automático: evita sobreposição em qualquer largura/tamanho de letra
  var header = document.querySelector('.site-header');
  var inner = document.querySelector('.header-inner');
  var brand = document.querySelector('.brand');
  function checkNav() {
    header.classList.remove('compact');
    var needed = brand.offsetWidth + nav.scrollWidth + 40;
    if (needed > inner.clientWidth) header.classList.add('compact');
    else closeMenu();
  }
  window.addEventListener('resize', checkNav);
  window.addEventListener('load', checkNav);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(checkNav);
  ['font-inc', 'font-dec', 'font-reset'].forEach(function (id) {
    document.getElementById(id).addEventListener('click', checkNav);
  });
  checkNav();

  // Ano no rodapé
  document.getElementById('ano').textContent = new Date().getFullYear();
})();
