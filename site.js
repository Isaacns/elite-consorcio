/* Site institucional da Elite — menu do celular, WhatsApp flutuante recolhido na leitura e ano do rodapé. */
(function (d) {
  "use strict";
  var raiz = d.documentElement, b = d.querySelector(".burger"), m = d.getElementById("menu");
  function abrir(sim) {
    b.setAttribute("aria-expanded", sim ? "true" : "false");
    b.setAttribute("aria-label", sim ? "Fechar menu" : "Abrir menu");
    raiz.classList.toggle("menu-aberto", sim);
  }
  if (b && m) {
    b.addEventListener("click", function () { abrir(b.getAttribute("aria-expanded") !== "true"); });
    d.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && b.getAttribute("aria-expanded") === "true") { abrir(false); b.focus(); }
    });
    m.addEventListener("click", function (e) { if (e.target.closest && e.target.closest("a")) abrir(false); });
  }
  // WhatsApp flutuante fora do texto: no topo o botão WhatsApp do próprio topo da página já está na tela,
  // e enquanto a pessoa desce lendo ele fica recolhido. Aparece quando ela sobe e no fim da página.
  var y0 = window.scrollY;
  function fimDaPagina(y) { return y + window.innerHeight >= raiz.scrollHeight - 24; }
  function ajustar(y) { raiz.classList.toggle("wa-recolhido", !fimDaPagina(y) && (y < 160 || y > y0)); }
  if (d.querySelector(".wa-float")) {
    ajustar(y0);
    window.addEventListener("scroll", function () {
      var y = window.scrollY;
      if (Math.abs(y - y0) < 8 && !fimDaPagina(y)) return;
      ajustar(y);
      y0 = y;
    }, { passive: true });
  }
  var ano = d.getElementById("ano");
  if (ano) ano.textContent = String(new Date().getFullYear());
})(document);
