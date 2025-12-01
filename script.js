// Animações suaves ao rolar a página
const elements = document.querySelectorAll('.fade');

function showElements() {
    elements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            el.classList.add('show');
        }
    });
}

window.addEventListener('scroll', showElements);
window.addEventListener('load', showElements);

const formulario = document.getElementById("sacForm");
const msgRetorno = document.getElementById("msgRetorno");

formulario.addEventListener("submit", function (e) {
    e.preventDefault();

    msgRetorno.innerText =
        "Sua mensagem foi enviada com sucesso! A equipe da prefeitura responderá em breve.";
    msgRetorno.style.display = "block";

    formulario.reset();
});
