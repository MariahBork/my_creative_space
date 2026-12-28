/* contact.js - trata o envio do formulario de contato.
   Ainda nao existe backend: por enquanto a resposta so aparece na tela.
   Carregado so em contact.html. */
(function () {
  'use strict';

  var form = document.getElementById('form-contact');
  if (!form) return;

  var aviso = document.getElementById('contact-feedback');

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var nome = document.getElementById('name').value.trim();

    if (aviso) {
      aviso.textContent = 'Obrigada pela mensagem, ' + nome +
        '! O envio de verdade ainda nao esta ligado.';
    }

    form.reset();
  });
})();
