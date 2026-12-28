/* =============================================================
   scene.js - monta uma cena declarada em scenes/<id>/cena.json

   Uso no HTML:
     <section class="cena" data-cena="gallery"></section>

   Camadas, animacoes e pontos clicaveis vem todas do JSON.
   ============================================================= */
(function () {
  'use strict';

  var script = document.currentScript;
  var BASE = new URL('../scenes/', script ? script.src : location.href).href;

  function pct(valor, total) {
    return (valor / total * 100) + '%';
  }

  function posicionar(node, area, W, H) {
    if (!area) return;
    node.style.left = pct(area[0], W);
    node.style.top = pct(area[1], H);
    node.style.width = pct(area[2], W);
    node.style.height = pct(area[3], H);
  }

  function camada(cam, id, W, H) {
    var img = document.createElement('img');
    img.className = 'cena-camada';
    img.alt = cam.alt || '';
    img.decoding = 'async';
    img.draggable = false;

    if (cam.anim) img.classList.add('anim-' + cam.anim);
    if (cam.luz) img.classList.add('cena-luz');
    if (cam.origem) {
      img.style.transformOrigin = pct(cam.origem[0], W) + ' ' + pct(cam.origem[1], H);
    }
    if (cam.area) posicionar(img, cam.area, W, H);

    img.onerror = function () {
      var bloco = document.createElement('div');
      bloco.className = 'cena-placeholder';
      bloco.textContent = cam.arquivo;
      if (cam.area) posicionar(bloco, cam.area, W, H);
      img.replaceWith(bloco);
    };

    img.src = new URL(id + '/' + cam.arquivo, BASE).href;
    return img;
  }

  function ponto(p, el, W, H, id) {
    if (!p.area) {
      console.info('[cena] ponto "' + p.id + '" sem area em ' + id + '.json: ainda nao clicavel.');
      return null;
    }

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cena-ponto';
    btn.dataset.acao = p.acao;
    btn.setAttribute('aria-label', p.rotulo || p.acao);
    btn.title = p.rotulo || '';
    posicionar(btn, p.area, W, H);

    btn.addEventListener('click', function () {
      if (p.acao === 'alternar-luz') el.classList.toggle('acesa');
      el.dispatchEvent(new CustomEvent('cena:acao', {
        bubbles: true,
        detail: { cena: id, id: p.id, acao: p.acao }
      }));
    });

    return btn;
  }

  function montar(el) {
    var id = el.dataset.cena;
    if (!id) return;

    fetch(new URL(id + '/cena.json', BASE))
      .then(function (r) { return r.json(); })
      .then(function (cfg) {
        var W = (cfg.tamanho && cfg.tamanho[0]) || 320;
        var H = (cfg.tamanho && cfg.tamanho[1]) || 180;

        el.style.aspectRatio = W + ' / ' + H;
        el.dataset.cenaId = id;

        (cfg.camadas || []).forEach(function (cam) {
          el.appendChild(camada(cam, id, W, H));
        });

        (cfg.cliques || []).forEach(function (p) {
          var btn = ponto(p, el, W, H, id);
          if (btn) el.appendChild(btn);
        });

        el.classList.add('cena-pronta');
      })
      .catch(function (err) {
        console.warn('[cena] nao consegui carregar ' + id + '/cena.json', err);
      });
  }

  function iniciar() {
    document.querySelectorAll('.cena[data-cena]').forEach(montar);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciar);
  } else {
    iniciar();
  }
})();
