
// MENU MOBILE

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".navigation");

if (menuButton && nav) {

  menuButton.addEventListener("click", () => {

    const opened = nav.classList.toggle("open");

    menuButton.setAttribute(
      "aria-expanded",
      String(opened)
    );

    menuButton.setAttribute(
      "aria-label",
      opened ? "Fechar menu" : "Abrir menu"
    );

    menuButton.textContent = opened ? "×" : "☰";

  });


  // FECHAR MENU AO CLICAR EM UM LINK

  nav.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

      nav.classList.remove("open");

      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Abrir menu");

      menuButton.textContent = "☰";

    });

  });


  // FECHAR MENU AO CLICAR FORA

  document.addEventListener("click", event => {

    const clickedInsideMenu = nav.contains(event.target);
    const clickedButton = menuButton.contains(event.target);

    if (!clickedInsideMenu && !clickedButton) {

      nav.classList.remove("open");

      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Abrir menu");

      menuButton.textContent = "☰";

    }

  });

}


// ANIMAÇÕES DE ENTRADA AO ROLAR A PÁGINA

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

  const observer = new IntersectionObserver(

    (entries, observer) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");

          observer.unobserve(entry.target);

        }

      });

    },

    {
      threshold: 0.12,
      rootMargin: "0px 0px -30px 0px"
    }

  );

  revealElements.forEach(element => {
    observer.observe(element);
  });

} else {

  revealElements.forEach(element => {
    element.classList.add("visible");
  });

}


// EFEITO DE MOVIMENTO SUAVE DO GLOBO

const statsBanner = document.querySelector(".stats-banner");
const statsGlobe = document.querySelector(".stats-globe");

if (statsBanner && statsGlobe &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

  statsBanner.addEventListener("mousemove", event => {

    const rect = statsBanner.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    const moveX = (x - 0.5) * 12;
    const moveY = (y - 0.5) * 8;

    statsGlobe.style.transform =
      `scale(1.04) translate(${moveX}px, ${moveY}px)`;

  });

  statsBanner.addEventListener("mouseleave", () => {
    statsGlobe.style.transform = "";
  });

}


// ANIMAÇÃO DOS CARDS AO PASSAR O MOUSE

document.querySelectorAll(".service-card").forEach(card => {

  card.addEventListener("mouseenter", () => {
    card.classList.add("hovered");
  });

  card.addEventListener("mouseleave", () => {
    card.classList.remove("hovered");
  });

});
