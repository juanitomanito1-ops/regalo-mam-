document.addEventListener('DOMContentLoaded', () => {
    const sobre = document.getElementById('sobre');
    const sonido = document.getElementById('sonidoPapel');

    sobre.addEventListener('click', () => {
        if (!sobre.classList.contains('abierto')) {
            sonido.currentTime = 0;
            sonido.play().catch(e => console.log("Clic para activar sonido"));
        }
        sobre.classList.toggle('abierto');
    });
});