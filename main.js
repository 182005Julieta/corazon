
const boton=document.querySelector(".botonRegalo");
const musica = document.getElementById("bgMusic");
boton.addEventListener("click", (e) => {
    e.preventDefault();
    musica.currentTime = 11;
    musica.play();
        musica.addEventListener("timeupdate", () => {
        if (musica.currentTime >= 180) {
            musica.pause();
            musica.currentTime = 0; // opcional: reinicia al inicio
        }
    });
    window.open("contenido.html", "_blank");
})