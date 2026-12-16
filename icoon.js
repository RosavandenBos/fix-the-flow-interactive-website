
// Gegevens ophalen uit de URL
const params = new URLSearchParams(window.location.search);

const iconName = params.get('naam');
const originalPath = params.get('bestand');

// Elementen selecteren
const title = document.querySelector('#icon-title');
const filename = document.querySelector('#icon-filename');
const preview = document.querySelector('#icon-preview');
const infoName = document.querySelector('#info-name');

const downloadButton = document.querySelector('#download-svg');
const copySvgButton = document.querySelector('#copy-svg');
const copyNameButton = document.querySelector('#copy-name');

const variantButtons = document.querySelectorAll('.variant-button');

// Controleren of er een geldig icoon is meegegeven
if (!iconName || !originalPath ||
    !originalPath.startsWith('assets/Svg/Line/')) {

    document.querySelector('.detail-content').innerHTML =
        '<p>Dit icoon kon niet worden gevonden. Ga terug naar het iconenoverzicht.</p>';

} else {

    // Bestandsnaam en titel instellen
    const fileName = originalPath.split('/').pop();

    document.title = iconName + ' | GemeentenIconen';

    title.textContent = iconName;
    filename.textContent = fileName;
    infoName.textContent = iconName;

    // Pad naar het icoon in de verschillende mappen
    const relativePath = originalPath.replace('assets/Svg/Line/', '');

    const styles = {
        'Line': 'Line',
        'Fill': 'Fill',
        'Regular': 'Regular',
        'Regular diapositive': 'Regular diapositive'
    };

    let selectedStyle = 'Line';
    let selectedPath = originalPath;

    // Variantpaden instellen
    function getIconPath(style) {
        return 'assets/Svg/' + styles[style] + '/' + relativePath;
    }

    // Kleine previews instellen
    document.querySelector('#preview-line').src = getIconPath('Line');
    document.querySelector('#preview-fill').src = getIconPath('Fill');
    document.querySelector('#preview-regular').src = getIconPath('Regular');
    document.querySelector('#preview-diapositive').src =
        getIconPath('Regular diapositive');

    // Geselecteerde variant weergeven
    function selectVariant(style) {

        selectedStyle = style;
        selectedPath = getIconPath(style);

        preview.src = selectedPath;
        preview.alt = iconName + ' - ' + style;

        downloadButton.href = selectedPath;
        downloadButton.download = fileName;

        variantButtons.forEach(button => {
            button.classList.toggle(
                'active',
                button.dataset.style === style
            );
        });
    }

    // Klikken op de varianten
    variantButtons.forEach(button => {
        button.addEventListener('click', () => {
            selectVariant(button.dataset.style);
        });
    });

    // SVG kopiëren
    copySvgButton.addEventListener('click', async () => {
        try {
            const response = await fetch(selectedPath);

            if (!response.ok) {
                throw new Error('SVG niet gevonden');
            }

            const svgCode = await response.text();

            await navigator.clipboard.writeText(svgCode);

            copySvgButton.textContent = 'SVG gekopieerd!';
        } catch (error) {
            copySvgButton.textContent = 'Kopiëren mislukt';
        }
    });

    // Naam kopiëren
    copyNameButton.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(iconName);
            copyNameButton.textContent = 'Naam gekopieerd!';
        } catch (error) {
            copyNameButton.textContent = 'Kopiëren mislukt';
        }
    });

    // Beginnen met Line
    selectVariant('Line');
}


// Navigatiemenu
const menuButton = document.querySelector('.menu-button');
const menu = document.querySelector('.menu');

if (menuButton && menu) {

    menuButton.addEventListener('click', () => {
        menu.classList.toggle('open');

        menuButton.setAttribute(
            'aria-expanded',
            menu.classList.contains('open')
        );
    });

    document.addEventListener('click', event => {
        if (!menu.contains(event.target)) {
            menu.classList.remove('open');
            menuButton.setAttribute('aria-expanded', 'false');
        }
    });

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            menu.classList.remove('open');
            menuButton.setAttribute('aria-expanded', 'false');
        }
    });
}


// ========================================
// FEEDBACKFORMULIER
// ========================================

const feedbackToggle = document.querySelector('#feedback-toggle');
const feedbackForm = document.querySelector('#feedback-form');
const feedbackSuccess = document.querySelector('#feedback-success');
const feedbackIconName = document.querySelector('#feedback-icon-name');

if (feedbackToggle && feedbackForm) {

    // Naam van het icoon invullen
    feedbackIconName.textContent = iconName || 'Onbekend';

    // Formulier openen en sluiten
    feedbackToggle.addEventListener('click', () => {

        feedbackForm.hidden = !feedbackForm.hidden;

        feedbackToggle.textContent = feedbackForm.hidden
            ? 'Geef feedback over dit icoon'
            : 'Formulier sluiten';

    });

    // Feedbackformulier verwerken
    feedbackForm.addEventListener('submit', event => {

        event.preventDefault();

        const feedback = {
            icoon: iconName,
            type: document.querySelector('#feedback-type').value,
            bericht: document.querySelector('#feedback-message').value
        };

        console.log('Ingezonden feedback:', feedback);

        feedbackForm.hidden = true;
        feedbackToggle.hidden = true;
        feedbackSuccess.hidden = false;

    });

}
