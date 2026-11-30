// CÓDIGO DEL KIT: no es parte de los tickets, no hace falta tocarlo.
// Arrastrar una pieza de la lista hasta la nave. El clic de los tickets sigue funcionando igual.

// Al empezar a arrastrar: guarda el id de la pieza y marca en <body> qué categoría se arrastra (la nave ilumina ese slot).
export function iniciarArrastre(evento, pieza) {
    evento.dataTransfer.setData("text/plain", pieza.id);
    evento.dataTransfer.effectAllowed = "copy";
    document.body.dataset.arrastrando = pieza.categoria;
}

export function terminarArrastre() {
    delete document.body.dataset.arrastrando;
}
