function googleTranslateElementInit() {
    var userLang = navigator.language || navigator.userLanguage;

    if (!userLang.toLowerCase().startsWith('fr')) {
        // On pré-remplit le cookie de Google par sécurité
        document.cookie = "googtrans=/fr/en; path=/";

        // Initialisation SANS InlineLayout.SIMPLE pour générer le <select>
        new google.translate.TranslateElement({
            pageLanguage: 'fr',
            includedLanguages: 'en',
            autoDisplay: false
        }, 'google_translate_element');

        // Vérifie toutes les 200ms si le menu est prêt (plus fiable que 1000ms fixe)
        var checkExist = setInterval(function() {
            var select = document.querySelector('select.goog-te-combo');
            if (select) {
                select.value = 'en';
                select.dispatchEvent(new Event('change'));
                clearInterval(checkExist); // On arrête la vérification une fois traduit
            }
        }, 200);
    }
}

// Chargement dynamique avec l'URL complète non tronquée
var domain = 'translate.google.com';
var path = '/translate_a/element.js?cb=googleTranslateElementInit';

var googleScript = document.createElement('script');
googleScript.type = 'text/javascript';
googleScript.src = 'https://' + domain + path;
document.body.appendChild(googleScript);
