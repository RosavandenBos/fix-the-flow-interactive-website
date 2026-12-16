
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
