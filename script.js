
// 1. Selecteer de menu button
let menuButton = document.querySelector('.menu-button');

// Selecteer het menu
let menu = document.querySelector('.menu');

// 2. Wacht tot iemand op de button klikt
menuButton.addEventListener('click', function() {

    // 3. Voeg de class open toe of haal deze weg
    menu.classList.toggle('open');

    // Pas de aria-expanded waarde aan
    let menuOpen = menu.classList.contains('open');
    menuButton.setAttribute('aria-expanded', menuOpen);

});

// Sluit het menu wanneer je buiten het menu klikt
document.addEventListener('click', function(event) {

    if (!menu.contains(event.target)) {
        menu.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
    }

});

// Sluit het menu met Escape
document.addEventListener('keydown', function(event) {

    if (event.key === 'Escape') {
        menu.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
    }

});