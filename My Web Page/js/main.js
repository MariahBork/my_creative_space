/* main.js
   Comportamentos que valem para todo o site: tema, idioma, volume do lofi
   e atalhos de acessibilidade. Cada bloco so roda se a pagina tiver o
   elemento que ele controla, entao o mesmo arquivo serve em todas. */
(function () {
  'use strict';

  var body = document.body;

  /* ---------- tema: noite / dia ---------- */
  var CHAVE_TEMA = 'mcs-tema';
  var temaSalvo = localStorage.getItem(CHAVE_TEMA);

  if (temaSalvo === 'theme-day' || temaSalvo === 'theme-night') {
    body.classList.remove('theme-night', 'theme-day');
    body.classList.add(temaSalvo);
  }

  var botaoTema = document.getElementById('theme-toggle');
  if (botaoTema) {
    botaoTema.addEventListener('click', function () {
      var eraNoite = body.classList.contains('theme-night');
      body.classList.toggle('theme-night', !eraNoite);
      body.classList.toggle('theme-day', eraNoite);
      localStorage.setItem(CHAVE_TEMA, eraNoite ? 'theme-day' : 'theme-night');
    });
  }

  /* ---------- idioma: pt / en ---------- */
  var CHAVE_IDIOMA = 'mcs-idioma';
  var idioma = localStorage.getItem(CHAVE_IDIOMA) || 'pt';
  var dicionario = null;

  function traduzir() {
    if (!dicionario || !dicionario[idioma]) return;

    document.documentElement.lang = idioma === 'pt' ? 'pt-BR' : 'en';
    body.setAttribute('data-lang', idioma);

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var chave = el.getAttribute('data-i18n').split('.');
      var valor = dicionario[idioma];
      chave.forEach(function (parte) {
        valor = valor && valor[parte];
      });
      if (typeof valor === 'string') el.textContent = valor;
    });
  }

  fetch('data/lang.json')
    .then(function (resposta) { return resposta.json(); })
    .then(function (json) {
      dicionario = json;
      traduzir();

      var botaoIdioma = document.getElementById('lang-switch');
      if (botaoIdioma) {
        botaoIdioma.addEventListener('click', function () {
          idioma = idioma === 'pt' ? 'en' : 'pt';
          localStorage.setItem(CHAVE_IDIOMA, idioma);
          traduzir();
        });
      }
    })
    .catch(function () {
      /* sem servidor local o fetch falha e a pagina fica no idioma do HTML */
    });

  /* ---------- volume do player lo-fi (so mexe onde existe) ---------- */
  var volume = document.getElementById('volume');
  var player = document.getElementById('lofi-player');

  if (volume && player) {
    player.volume = Number(volume.value);
    volume.addEventListener('input', function () {
      player.volume = Number(volume.value);
    });
  }

  /* ---------- acessibilidade: Alt+H contraste, Alt+F fonte maior ---------- */
  document.addEventListener('keydown', function (e) {
    if (!e.altKey) return;
    var tecla = e.key.toLowerCase();
    if (tecla === 'h') body.classList.toggle('high-contrast');
    if (tecla === 'f') body.classList.toggle('font-large');
  });
})();
