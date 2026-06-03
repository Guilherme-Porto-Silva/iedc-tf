const slides = [];

const botaoVoltar = document.getElementById('btn-prev');

const botaoAvancar = document.getElementById('btn-next');

let slideAtual = 0;

function pegar_slides () {

    slides.push(...document.querySelectorAll('.slide'));
}

function mostrarSlide (proximoSlide) {
    
    if (proximoSlide < 0) slideAtual = slides.length - 1;

    else if (proximoSlide >= slides.length) slideAtual = 0;

    else slideAtual = proximoSlide;

    slides.forEach(slide => { slide.classList.remove('atual'); });

    slides[slideAtual].classList.add('atual');
}

botaoVoltar.addEventListener('click', () => { mostrarSlide(slideAtual - 1); });

botaoAvancar.addEventListener('click', () => { mostrarSlide(slideAtual + 1); });

document.addEventListener('keydown', (e) => {

    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') mostrarSlide(slideAtual - 1);

    else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') mostrarSlide(slideAtual + 1);
});