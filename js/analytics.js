/**
 * Mesure d'audience avec GoatCounter (open source, sans cookies).
 * Le script de GoatCounter compte les pages vues ; ce fichier ajoute
 * des événements : ouverture d'un projet et clics de contact.
 * Tableau de bord : https://fabienchung.goatcounter.com
 */
(function () {
  function track(path, title) {
    if (window.goatcounter && window.goatcounter.count) {
      window.goatcounter.count({ path: path, title: title || path, event: true });
    }
  }
  window.trackEvent = track;

  // Clics de contact, y compris dans les fiches projet ajoutées après coup.
  document.addEventListener('click', function (e) {
    var el = e.target.closest('a, button');
    if (!el) return;
    var href = el.getAttribute('href') || '';
    if (href.indexOf('mailto:') === 0) track('clic-email', 'Clic : M’écrire');
    else if (href.indexOf('linkedin.com') !== -1) track('clic-linkedin', 'Clic : LinkedIn');
    else if (el.id === 'copy-email-btn') track('clic-copier-email', 'Clic : copier l’adresse');
  });
})();
