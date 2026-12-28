/* devlogs.js - carrega as entradas do diario a partir de data/logs.json.
   Carregado so em devlog.html. */
(function () {
  'use strict';

  var container = document.getElementById('logs-container');
  if (!container) return;

  fetch('data/logs.json')
    .then(function (resposta) { return resposta.json(); })
    .then(function (logs) {
      container.innerHTML = '';

      logs.forEach(function (log) {
        var entrada = document.createElement('article');
        entrada.className = 'log-entry';

        var titulo = document.createElement('h3');
        titulo.textContent = log.title;

        var texto = document.createElement('p');
        texto.textContent = log.content;

        var data = document.createElement('small');
        data.textContent = log.date;

        entrada.appendChild(titulo);
        entrada.appendChild(texto);
        entrada.appendChild(data);
        container.appendChild(entrada);
      });
    })
    .catch(function () {
      container.innerHTML = '<p>Nao consegui carregar o diario. Rode o site por um servidor local.</p>';
    });
})();
