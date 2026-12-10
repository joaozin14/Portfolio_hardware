// ==========================================================================
// 1. ASSUNTO DINÂMICO DO FORMULÁRIO DE CONTATO
// ==========================================================================
const campoNome = document.getElementById('nome');
const campoAssunto = document.getElementById('formulario-assunto');

if (campoNome && campoAssunto) {
    campoNome.addEventListener('input', function() {
        if (campoNome.value.trim() !== "") {
            campoAssunto.value = `Contato: ${campoNome.value}`;
        } else {
            campoAssunto.value = "Novo Contato do Portfólio";
        }
    });
}

// ==========================================================================
// 2. CONTROLE PARA MÚLTIPLOS CARROSSÉIS (FOTOS E VÍDEOS)
// ==========================================================================
document.querySelectorAll('.pc-carrossel').forEach((carrossel) => {
    const slides = carrossel.querySelector('.carrossel-slides');
    const slideItems = carrossel.querySelectorAll('.slide');
    const prevBtn = carrossel.querySelector('.btn-prev');
    const nextBtn = carrossel.querySelector('.btn-next');
    const bolinhas = carrossel.querySelectorAll('.bolinha');
    
    let indexAtual = 0;
    const totalSlides = slideItems.length;

    function atualizarCarrossel() {
        // Pausa qualquer vídeo dentro deste carrossel ao mudar de slide
        carrossel.querySelectorAll('video').forEach(video => video.pause());

        slides.style.transform = `translateX(-${indexAtual * 100}%)`;
        slides.style.transition = "transform 0.4s ease-in-out";

        bolinhas.forEach((bolinha, idx) => {
            if (idx === indexAtual) {
                bolinha.classList.add('ativa');
            } else {
                bolinha.classList.remove('ativa');
            }
        });
    }

    nextBtn.addEventListener('click', () => {
        indexAtual = (indexAtual < totalSlides - 1) ? indexAtual + 1 : 0;
        atualizarCarrossel();
    });

    prevBtn.addEventListener('click', () => {
        indexAtual = (indexAtual > 0) ? indexAtual - 1 : totalSlides - 1;
        atualizarCarrossel();
    });

    bolinhas.forEach((bolinha, idx) => {
        bolinha.addEventListener('click', () => {
            indexAtual = idx;
            atualizarCarrossel();
        });
    });
});