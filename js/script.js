const menuknop = document.querySelector(".menuknop");
const menu = document.querySelector(".menu");

// Opent of sluit het menu op kleine schermen
function wisselMenu() {
    const isOpen = menu.classList.toggle("open");
    menuknop.setAttribute("aria-expanded", isOpen);
}

menuknop.addEventListener("click", wisselMenu);

// Escape sluit het menu
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("open")) {
        wisselMenu();
        menuknop.focus();
    }
});
