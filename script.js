const buttons = document.querySelectorAll(".perguntas button");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const dd = document.getElementById(button.getAttribute("aria-controls"));
    const isOpen = button.getAttribute("aria-expanded") === "true";

    // fecha todos
    document
      .querySelectorAll(".perguntas dd")
      .forEach((d) => d.classList.remove("active"));
    document.querySelectorAll(".perguntas button").forEach((b) => {
      b.setAttribute("aria-expanded", "false");
      b.querySelector("img").src = "./img/icon-plus.svg";
    });

    // abre o clicado (se estava fechado)
    if (!isOpen) {
      dd.classList.add("active");
      button.setAttribute("aria-expanded", "true");
      button.querySelector("img").src = "./img/icon-minus.svg";
    }
  });
});
