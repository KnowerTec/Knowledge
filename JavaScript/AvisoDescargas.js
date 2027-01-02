//Mensaje
document.addEventListener("DOMContentLoaded", function () {
    const avisoMostrado = localStorage.getItem("avisoDownload");

    if (!avisoMostrado){
        alert(
            "¡IMPORTANTE!: recurso de terceros\n\n" +
            "Estás a punto de acceder o descargar una herramienta proporcionada por un " + 
            "sitio web externo a Knowledge. ¡Gracias por tu visita!"
          );
        localStorage.setItem("avisoDownload", "true");
    }
});