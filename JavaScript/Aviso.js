document.addEventListener("DOMContentLoaded", function () {
    const avisoMostrado = localStorage.getItem("avisoKnowledge");

    if (!avisoMostrado){
        alert(
            "¡IMPORTANTE! SOBRE EL CONTENIDO DE TERCEROS\n\n" +
            "Te quiero dar la bienvenida a esta página.\n" +
            "Quiero informarte que algunos de los contenidos, " +
            "cursos, videos, herramientas y recursos disponibles aquí " +
            "pertenecen a terceros y se comparten mediante enlaces a sus " +
            "respectivas plataformas o sitios web.\n" +
            "Este material no es de producción propia de Knowledge.\n" + 
            "Los derechos de autor y demás derechos de propiedad intelectual " +
            "pertenecen a sus respectivos autores, creadores o titulares." +
            "\nKnowledge no reclama propiedad sobre estos contenidos ni pretende " +
            "representar o afirmar que existe una colaboración o patrocinio " + 
            "por parte de sus propietarios.\n" +
            "Te invitamos a visitar las fuentes originales y respetar sus " +
            "condiciones de uso. ¡Gracias por tu visita!");
        localStorage.setItem("avisoKnowledge", "true");
    }
});