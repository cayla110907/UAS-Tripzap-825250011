document.addEventListener('DOMContentLoaded', function() {
    const btnKeAtas = document.getElementById('btnKeAtas');
    const btnKeBawah = document.getElementById('btnKeBawah');

    if (btnKeAtas) {
        btnKeAtas.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });

    }

});