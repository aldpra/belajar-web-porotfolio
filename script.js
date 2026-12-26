const tombolTema = document.getElementById('tombol-tema');

tombolTema.addEventListener('click', () => {
    document.body.classList.toggle('mode-gelap');

    if (document.body.classList.contains('mode-gelap')) {
        tombolTema.textContent = 'Mode Terang';
    } else {
        tombolTema.textContent = 'Mode Gelap';
    }
});