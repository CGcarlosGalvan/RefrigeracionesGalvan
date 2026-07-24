// BOTÓN COTIZA → WHATSAPP DIRECTO
document.getElementById("btnCotiza")?.addEventListener("click", () => {
    window.open(
        "https://wa.me/5491123525842?text=Hola,%20quiero%20solicitar%20una%20cotización",
        "_blank"
    );
});

// BOTÓN VER MÁS → SCROLL A PRODUCTOS
document.getElementById("btnVerMas")?.addEventListener("click", () => {
    document.querySelector("#productos")?.scrollIntoView({
        behavior: "smooth"
    });
});

// BOTÓN CATÁLOGO (si existe)
document.getElementById("btnCatalogo")?.addEventListener("click", () => {
    document.querySelector(".productos")?.scrollIntoView({
        behavior: "smooth"
    });
});

// BOTÓN CTA → WHATSAPP
document.getElementById("btnCTA")?.addEventListener("click", () => {
    window.open(
        "https://wa.me/5491123525842?text=Hola,%20quiero%20una%20cotización",
        "_blank"
    );
});