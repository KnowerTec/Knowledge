
document.addEventListener("DOMContentLoaded", function () {

    // Año automático del footer
    document.getElementById("year").textContent =
        new Date().getFullYear();

    // Aviso de plataformas externas: solo una vez por navegador
    const notice = document.getElementById("externalNotice");
    const closeButton = document.getElementById("closeNotice");

    const noticeSeen = localStorage.getItem("knowledgeExternalNotice");

    if (noticeSeen === "true") {
        notice.style.display = "none";
    }

    closeButton.addEventListener("click", function () {
        notice.style.display = "none";

        localStorage.setItem(
            "knowledgeExternalNotice",
            "true"
        );
    });

});