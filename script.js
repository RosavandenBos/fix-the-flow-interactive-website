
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

let filterToggle = document.querySelector('#filter-toggle');
let filterMenu = document.querySelector('#filter-menu');

filterToggle.addEventListener('click', function() {
    filterMenu.classList.toggle('open');

    let menuOpen = filterMenu.classList.contains('open');
    filterToggle.setAttribute('aria-expanded', menuOpen);
});

// Sluiten wanneer je buiten de pop-up klikt
document.addEventListener('click', function(event) {
    if (!filterMenu.contains(event.target)) {
        filterMenu.classList.remove('open');
        filterToggle.setAttribute('aria-expanded', 'false');
    }
});

// Sluiten met Escape
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        filterMenu.classList.remove('open');
        filterToggle.setAttribute('aria-expanded', 'false');
    }
});