/* projects.js - abre e fecha o modal de detalhes dos cartoes de projeto.
   Carregado so em projects.html. */
(function () {
  'use strict';

  var modal = document.getElementById('project-modal');
  if (!modal) return;

  var imagem = document.getElementById('modal-image');
  var titulo = document.getElementById('modal-title');
  var descricao = document.getElementById('modal-description');
  var botaoFechar = document.getElementById('modal-close');

  function fechar() {
    modal.style.display = 'none';
  }

  document.querySelectorAll('.project-card').forEach(function (card) {
    var link = card.querySelector('a');
    var img = card.querySelector('img');
    var h3 = card.querySelector('h3');
    var p = card.querySelector('p');
    if (!link || !img || !h3 || !p) return;

    link.addEventListener('click', function (e) {
      e.preventDefault();
      imagem.src = img.src;
      imagem.alt = img.alt;
      titulo.textContent = h3.textContent;
      descricao.textContent = p.textContent;
      modal.style.display = 'flex';
    });
  });

  if (botaoFechar) botaoFechar.addEventListener('click', fechar);

  modal.addEventListener('click', function (e) {
    if (e.target === modal) fechar();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') fechar();
  });
})();
