
const filterBtns = document.querySelectorAll('.filter-btn');
const lieuCards = document.querySelectorAll('.lieu-card');


filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const category = btn.getAttribute('data-category');
        lieuCards.forEach(card => {
            if (category === 'all' || card.getAttribute('data-category') === category) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// Itinéraires
const itinBtns = document.querySelectorAll('.itin-btn');
const itinList = document.getElementById('itineraire-list');

// Exemple d’itinéraires
const itineraires = {
    1: [
        "Matin : Visite du musée central",
        "Midi : Déjeuner au café local",
        "Après-midi : Promenade au parc central",
        "Soir : Dîner dans le quartier historique"
    ],
    2: [
        "Jour 1 : Musée + parc + café",
        "Jour 2 : Balade en bateau + shopping + soirée au théâtre"
    ],
    7: [
        "Jour 1 : Musée + parc",
        "Jour 2 : Quartier historique + café",
        "Jour 3 : Excursion nature",
        "Jour 4 : Journée shopping",
        "Jour 5 : Visite d'un village voisin",
        "Jour 6 : Activités sportives",
        "Jour 7 : Détente et repas gastronomique"
    ]
};

// Fonction pour afficher l’itinéraire
itinBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const duration = btn.getAttribute('data-duration');
        const steps = itineraires[duration];

        // Vider la liste
        itinList.innerHTML = '';

        // Ajouter les étapes
        steps.forEach(step => {
            const li = document.createElement('li');
            li.textContent = step;
            itinList.appendChild(li);
        });
    });
});

// Formulaire Contact
const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Empêche l'envoi réel

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    // Validation simple
    if (name === '' || email === '' || message === '') {
        formMessage.style.color = 'red';
        formMessage.textContent = 'Veuillez remplir tous les champs.';
        return;
    }

    // Validation email basique
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
        formMessage.style.color = 'red';
        formMessage.textContent = 'Veuillez entrer un email valide.';
        return;
    }

    // Message de confirmation
    formMessage.style.color = 'green';
    formMessage.textContent = 'Merci pour votre message ! Nous vous répondrons bientôt.';

    // Réinitialiser le formulaire
    contactForm.reset();
});


// Mode sombre
const darkBtn = document.getElementById('dark-mode-btn');

if (darkBtn) {
    darkBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark');
        localStorage.setItem(
            'darkMode',
            document.body.classList.contains('dark')
        );
    });

    // Charger préférence
    if (localStorage.getItem('darkMode') === 'true') {
        document.body.classList.add('dark');
    }
}