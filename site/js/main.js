/*
 * Tuany Modas — prévia local (não oficial)
 * JavaScript progressivo e mínimo:
 *  - destaca o link da seção visível no menu (apenas feedback visual);
 *  - move o foco para a seção ao usar o menu, sem bloquear âncoras nativas;
 *  - nada de coleta de dados, rastreamento ou requisições externas.
 */
(function () {
  "use strict";

  // Mantém --sticky-header-h igual à altura real do cabeçalho (mobile quebra em duas linhas)
  // sem alterar --header-h, que define min-height do próprio cabeçalho (evita loop de layout).
  var siteHeader = document.querySelector(".site-header");
  if (siteHeader) {
    var syncStickyHeight = function () {
      var height = Math.ceil(siteHeader.getBoundingClientRect().height);
      if (height > 0) {
        document.documentElement.style.setProperty("--sticky-header-h", height + "px");
      }
    };
    syncStickyHeight();
    if ("ResizeObserver" in window) {
      new ResizeObserver(syncStickyHeight).observe(siteHeader);
    } else {
      window.addEventListener("resize", syncStickyHeight);
    }
  }

  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll(".site-nav a[href^='#']")
  );
  if (!navLinks.length) return;

  var sections = navLinks
    .map(function (link) {
      var id = link.getAttribute("href").slice(1);
      return document.getElementById(id);
    })
    .filter(Boolean);

  function setActive(id) {
    navLinks.forEach(function (link) {
      var isActive = link.getAttribute("href") === "#" + id;
      if (isActive) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  // Foco no destino depois do clique (navegação por teclado e leitores de tela)
  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      var target = document.getElementById(link.getAttribute("href").slice(1));
      if (!target) return;
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      window.setTimeout(function () {
        target.focus({ preventScroll: true });
      }, 0);
    });
  });

  if (!("IntersectionObserver" in window)) return;

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
  );

  sections.forEach(function (section) {
    observer.observe(section);
  });
})();
