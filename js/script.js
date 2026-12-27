console.log("Hello World");

const toggle = document.querySelector("#menu-toggle");
const menu = document.querySelector("#menu");

toggle.addEventListener("click", () => {
    const aperto = menu.classList.toggle("aperto");
    toggle.setAttribute("aria-expanded", String(aperto));
    toggle.textContent = aperto ? "✕" : "☰ Menu";
    toggle.setAttribute("aria-label", aperto ? "Chiudi menu" : "Apri menu");
})