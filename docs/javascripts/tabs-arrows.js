// Flechas para desplazarse por la barra de pestañas superior
(function () {
  function actualizar() {
    var list = document.querySelector(".md-tabs__list");
    if (!list) return;
    var grid = list.parentElement;
    var max = list.scrollWidth - list.clientWidth;
    grid.classList.toggle("tabs-puede-izq", list.scrollLeft > 4);
    grid.classList.toggle("tabs-puede-der", list.scrollLeft < max - 4);
  }

  function iniciar() {
    var list = document.querySelector(".md-tabs__list");
    if (!list) return;
    var grid = list.parentElement;

    if (!grid.querySelector(".tabs-flecha")) {
      grid.classList.add("tabs-con-flechas");
      [["izq", "❮", "Ver pestañas anteriores", -1],
       ["der", "❯", "Ver más pestañas", 1]].forEach(function (d) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "tabs-flecha tabs-flecha--" + d[0];
        b.textContent = d[1];
        b.title = d[2];
        b.setAttribute("aria-label", d[2]);
        b.addEventListener("click", function () {
          list.scrollBy({ left: d[3] * list.clientWidth * 0.6, behavior: "smooth" });
        });
        grid.appendChild(b);
      });
      list.addEventListener("scroll", actualizar, { passive: true });
    }

    // Centrar la pestaña de la página actual
    var activa = list.querySelector(".md-tabs__item--active");
    if (activa) {
      var x = activa.offsetLeft - (list.clientWidth - activa.offsetWidth) / 2;
      list.scrollLeft = Math.max(0, x);
    }
    actualizar();
  }

  window.addEventListener("resize", actualizar);
  if (typeof document$ !== "undefined") {
    document$.subscribe(iniciar);
  } else {
    document.addEventListener("DOMContentLoaded", iniciar);
  }
})();
