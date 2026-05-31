const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

let musicas = [
    {
        titulo: 'Ponto de Paz',
        artista: 'Theô',
        src: 'musicas/PontodePaz.mp3',
        img: 'img/6.png'
    },
    {
        titulo: 'pixote Mix',
        artista: 'pixote',
        src: 'musicas/Pixote.mp3',
        img: 'img/2.jpg'
    },
    {
        titulo: 'meia noite e pouca',
        artista: 'Lowz',
        src: 'musicas/Lowz - Meia noite e pouca (prod. Simøn).mp3',
        img: 'img/5.jpg'
    },
    {
        titulo: 'Até você voltar',
        artista: 'Henrique & juliano',
        src: 'musicas/Henrique e Juliano - Até Você Voltar.mp3',
        img: 'img/3.jpg'
    },
    {
        titulo: 'Pisciana (Prod.Simøn)',
        artista: 'Gabziim x Simøn x Agostta x Ravena',
        src: 'musicas/Gabziim x Simøn x Agostta x Ravena - Pisciana (Prod.Simøn).mp3',
        img: 'img/1.png'
    },
    {
        titulo: 'Cachecol (Prod.MarcusMaia)',
        artista: 'K a m a i t a c h i, Sanza, Prod.MarcusMaia',
        src: 'musicas/K a m a i t a c h i ft. Sanza - Cachecol (Prod.MarcusMaia).mp3',
        img: 'img/cachecol.jpg'
    },
    {
        titulo: 'Café das 6',
        artista: 'K a m a i t a c h i',
        src: 'musicas/K a m a i t a c h i - Café das 6.mp3',
        img: 'img/cafédas6.jpg'
    },
    {
        titulo: 'Carrinho de madeira',
        artista: 'K a m a i t a c h i',
        src: 'musicas/K a m a i t a c h i - carrinho de madeira.mp3',
        img: 'img/carrinhodemadeira.jpg'
    },
    {
        titulo: 'Cabelos Arco-íris',
        artista: 'K a m a i t a c h i',
        src: 'musicas/k a m a i t a c h i - Cabelos Arco-íris.mp3',
        img: 'img/cabelosarcoiris.jpg'
    },
    {
        titulo: 'Mc Siqueira',
        artista: 'Rafa Siqueira',
        src: 'musicas/Mc Siqueira.mp3',
        img: 'img/miniduque.jpeg'
    }
];

// =========================
// ELEMENTOS
// =========================

let musica = document.querySelector('audio');
let indexMusica = 0;

let duracaoMusica = document.querySelector('.fim');
let imagem = document.querySelector('img');
let nomeMusica = document.querySelector('.descrição h2');
let nomeArtista = document.querySelector('.descrição i');

let barraDuracao = document.querySelector('#duracao');
let progressBar = document.querySelector('#volumeaudio');

if (progressBar) {
    progressBar.addEventListener('click', seek);
}

// volume
const volumeSlider = document.getElementById('volumeSlider');
musica.volume = 1;

// =========================
// INICIAL
// =========================

renderizarMusica(indexMusica);

// =========================
// EVENTOS
// =========================

document.querySelector('.botao-play').addEventListener('click', tocarMusica);
document.querySelector('.botao-pause').addEventListener('click', pausarMusica);

musica.addEventListener('timeupdate', atualizarBarra);

// anterior
document.querySelector('.anterior').addEventListener('click', () => {
    indexMusica = (indexMusica - 1 + musicas.length) % musicas.length;
    renderizarMusica(indexMusica);
    musica.play();
});

// próxima
document.querySelector('.proxima').addEventListener('click', () => {
    indexMusica = (indexMusica + 1) % musicas.length;
    renderizarMusica(indexMusica);
    musica.play();
});

// volume slider
if (volumeSlider) {
    volumeSlider.addEventListener('input', () => {
        musica.volume = volumeSlider.value;
    });
    volumeSlider.value = 1;
}

// =========================
// FUNÇÕES
// =========================

function renderizarMusica(index) {
    musica.src = musicas[index].src;
    musica.load();

    nomeMusica.textContent = musicas[index].titulo;
    nomeArtista.textContent = musicas[index].artista;
    imagem.src = musicas[index].img;

    musica.onloadedmetadata = () => {
        duracaoMusica.textContent =
            segundosParaMinutos(Math.floor(musica.duration));
    };
}

function tocarMusica() {
    musica.play();
    document.querySelector('.botao-play').style.display = 'none';
    document.querySelector('.botao-pause').style.display = 'block';
}

function pausarMusica() {
    musica.pause();
    document.querySelector('.botao-play').style.display = 'block';
    document.querySelector('.botao-pause').style.display = 'none';
}

function atualizarBarra() {
    if (musica.duration) {
        barraDuracao.style.width =
            (musica.currentTime / musica.duration) * 100 + '%';
    }

    document.querySelector('.inicio').textContent =
        segundosParaMinutos(Math.floor(musica.currentTime));
}

function segundosParaMinutos(segundos) {
    let min = Math.floor(segundos / 60);
    let seg = segundos % 60;

    if (seg < 10) seg = '0' + seg;

    return `${min}:${seg}`;
}

function seek(e) {
    let percent = e.offsetX / this.offsetWidth;
    musica.currentTime = percent * musica.duration;
}