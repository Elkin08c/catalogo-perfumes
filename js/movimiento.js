/* =========================================================
   Movimiento: animaciones de scroll con GSAP
     1. entrada de la portada al cargar
     2. al bajar, el frasco se aleja y el nombre gigante se desliza
     3. los frascos de "Para quién" se abren en abanico
     4. las tarjetas del catálogo suben por tandas
   ========================================================= */
(() => {
  const $$ = (s) => [...document.querySelectorAll(s)];
  const gsap = window.gsap;
  if (!gsap || !window.ScrollTrigger) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  gsap.registerPlugin(ScrollTrigger);

  addEventListener("DOMContentLoaded", () => {
    const fin = { autoAlpha: 1, y: 0, x: 0, scale: 1, clearProps: "transform,opacity,visibility" };

    // 1. Entrada
    const mundo = document.querySelector("#mundo");
    mundo?.classList.add("intro");
    gsap.timeline({ defaults: { ease: "power3.out" }, onComplete: () => mundo?.classList.remove("intro") })
      .fromTo(".mundo-gigante", { autoAlpha: 0, scale: 1.12 }, { ...fin, duration: 1.4 }, 0)
      .fromTo(".mundo-frasco", { autoAlpha: 0, y: 80 }, { ...fin, duration: 1.2 }, 0.15)
      .fromTo(".mundo-info > *", { autoAlpha: 0, y: 26 }, { ...fin, duration: 0.8, stagger: 0.08 }, 0.45)
      .fromTo(".mundo-nav", { autoAlpha: 0, y: 20 }, { ...fin, duration: 0.8 }, 0.7)
      .fromTo(".top", { autoAlpha: 0 }, { ...fin, duration: 0.8 }, 0.3);

    // 2. Portada al hacer scroll
    gsap.timeline({ scrollTrigger: { trigger: "#mundo", start: "top top", end: "bottom top", scrub: 0.6 } })
      .to(".mundo-frasco", { yPercent: 14, scale: 0.86, ease: "none" }, 0)
      .to(".mundo-gigante", { xPercent: -12, ease: "none" }, 0)
      .to(".mundo-info, .mundo-nav", { y: -40, autoAlpha: 0, ease: "none" }, 0);

    // 3. Abanico de "Para quién"
    gsap.from(".puerta-frascos img", {
      scrollTrigger: { trigger: ".puertas", start: "top 82%", once: true },
      y: 60, autoAlpha: 0, duration: 1, stagger: 0.06, ease: "back.out(1.5)",
      clearProps: "transform,opacity,visibility",
    });

    // 4. Tarjetas (se vuelve a preparar cada vez que cambian los filtros)
    let lotes = [];
    const preparar = () => {
      lotes.forEach((t) => t.kill());
      const cards = $$("#grid .card");
      if (!cards.length) return;
      gsap.set(cards, { autoAlpha: 0, y: 40 });
      lotes = ScrollTrigger.batch(cards, {
        start: "top 95%", once: true,
        onEnter: (lote) => gsap.to(lote, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.06, ease: "power3.out", overwrite: true, clearProps: "transform,opacity,visibility" }),
      });
      ScrollTrigger.refresh();
    };
    preparar();
    document.addEventListener("catalogo:pintado", preparar);
  });

  addEventListener("load", () => ScrollTrigger.refresh());
})();
