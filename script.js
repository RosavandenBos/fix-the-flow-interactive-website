
// 1. Selecteer de menu button
let menuButton = document.querySelector('.menu-button');

// Selecteer het menu
let menu = document.querySelector('.menu');

// 2. Wacht tot iemand op de button klikt
menuButton.addEventListener('click', function () {

    // 3. Voeg de class open toe of haal deze weg
    menu.classList.toggle('open');

    // Pas de aria-expanded waarde aan
    let menuOpen = menu.classList.contains('open');
    menuButton.setAttribute('aria-expanded', menuOpen);

});

// Sluit het menu wanneer je buiten het menu klikt
document.addEventListener('click', function (event) {

    if (!menu.contains(event.target)) {
        menu.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
    }

});

// Sluit het menu met Escape
document.addEventListener('keydown', function (event) {

    if (event.key === 'Escape') {
        menu.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
    }

});

let filterToggle = document.querySelector('#filter-toggle');
let filterMenu = document.querySelector('#filter-menu');

filterToggle.addEventListener('click', function () {
    filterMenu.classList.toggle('open');

    let menuOpen = filterMenu.classList.contains('open');
    filterToggle.setAttribute('aria-expanded', menuOpen);
});

// Sluiten wanneer je buiten de pop-up klikt
document.addEventListener('click', function (event) {
    if (!filterMenu.contains(event.target)) {
        filterMenu.classList.remove('open');
        filterToggle.setAttribute('aria-expanded', 'false');
    }
});

// Sluiten met Escape
document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
        filterMenu.classList.remove('open');
        filterToggle.setAttribute('aria-expanded', 'false');
    }
});

// Stijlfilters voor de iconen
const styleButtons = document.querySelectorAll('[data-style]');
const iconCards = document.querySelectorAll('.icon-card');
const iconSearch = document.querySelector('#icon-search');

let selectedStyle = 'Line';

// Pas het pad van een icoon aan naar de gekozen stijl
function changeIconStyle(card, style) {
    const oldPath = card.getAttribute('href');

    if (!oldPath) return;

    let newPath = oldPath.replace(
        /\/(Line|Fill|Regular|Regular%20diapositive|Regular diapositive)\//,
        '/' + style + '/'
    );

    // Correctie voor de bestandsnaam Monument
    newPath = newPath.replace(/Monument\.svg$/, 'Monument%20.svg');

    card.setAttribute('href', newPath);

    const image = card.querySelector('img');

    if (image) {
        image.setAttribute('src', newPath);
    }
}

// Zoekfunctie en stijlfilter combineren
function filterIcons() {
    const searchTerm = iconSearch
        ? iconSearch.value.toLowerCase()
        : '';

    iconCards.forEach(card => {
        const iconName = card.textContent.toLowerCase();
        const matchesSearch = iconName.includes(searchTerm);

        card.style.display = matchesSearch ? '' : 'none';
    });
}

// Klik op een stijlknop
styleButtons.forEach(button => {
    button.addEventListener('click', function () {
        selectedStyle = this.dataset.style;

        // Actieve knop aanpassen
        styleButtons.forEach(styleButton => {
            styleButton.classList.remove('active');
        });

        this.classList.add('active');

        // Alle iconen aanpassen naar de gekozen stijl
        iconCards.forEach(card => {
            changeIconStyle(card, selectedStyle);
        });

        // Zoekfilter behouden
        filterIcons();
    });
});

// Zoekbalk laten werken
if (iconSearch) {
    iconSearch.addEventListener('input', filterIcons);
}


// ========================================
// ICONEN: DETAILPAGINA EN ALFABETISCHE VOLGORDE
// ========================================

const iconGrid = document.querySelector('#icon-grid');

if (iconGrid) {

    const cards = Array.from(
        iconGrid.querySelectorAll('.icon-card')
    );

    // 1. Ieder icoon een eigen detailpagina geven
    cards.forEach(card => {

        const svgPath = card.getAttribute('href');
        const nameElement = card.querySelector('span');

        if (!svgPath || !nameElement) return;

        const iconName = nameElement.textContent.trim();

        const detailUrl = new URL('icoon.html', window.location.href);

        detailUrl.searchParams.set('naam', iconName);
        detailUrl.searchParams.set('bestand', svgPath);

        card.href = detailUrl.href;

        // Voorkomen dat de browser de SVG direct downloadt
        card.removeAttribute('download');
    });


    // 2. Iconen alfabetisch sorteren (A-Z)
    cards.sort((a, b) => {

        const nameA = a.querySelector('span').textContent.trim();
        const nameB = b.querySelector('span').textContent.trim();

        return nameA.localeCompare(nameB, 'nl', {
            sensitivity: 'base',
            numeric: true
        });

    });

    cards.forEach(card => {
        iconGrid.appendChild(card);
    });

}

