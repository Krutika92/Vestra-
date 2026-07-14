const searchForm = document.getElementById('search-form');
const searchResult = document.getElementById('search-result');
const listings = Array.from(document.querySelectorAll('.listing-card'));
const partnerMessage = document.getElementById('partner-message');
const eventDateInput = document.getElementById('event-date');

const defaultDate = new Date();
defaultDate.setDate(defaultDate.getDate() + 7);
eventDateInput.value = defaultDate.toISOString().split('T')[0];

function updateResults(city, occasion, budget, fulfilment, dateText) {
    let visibleCount = 0;

    listings.forEach((card) => {
        const matchesCity = card.dataset.city === city;
        const matchesOccasion = occasion === 'All' || card.dataset.occasion === occasion;
        const matchesBudget = budget === 'All' || Number(card.dataset.budget) <= Number(budget);
        const matchesFulfilment = fulfilment === 'All' || card.dataset.fulfilment === fulfilment;
        const isVisible = matchesCity && matchesOccasion && matchesBudget && matchesFulfilment;

        card.classList.toggle('hidden', !isVisible);
        if (isVisible) {
            visibleCount += 1;
        }
    });

    if (visibleCount === 0) {
        searchResult.textContent = `No outfits match this search for ${city} on ${dateText}. Try another occasion, budget, or fulfilment option.`;
        return;
    }

    searchResult.textContent = `${visibleCount} outfit${visibleCount > 1 ? 's are' : ' is'} available in ${city} for ${dateText}. Scroll down to compare Wear Scores, boutique names, and booking options.`;
    document.getElementById('marketplace').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

searchForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const city = document.getElementById('city').value;
    const occasion = document.getElementById('occasion').value;
    const budget = document.getElementById('budget').value;
    const fulfilment = document.getElementById('fulfilment').value;
    const dateText = eventDateInput.value || 'your selected date';

    updateResults(city, occasion, budget, fulfilment, dateText);
});

function bookItem(item, boutique) {
    searchResult.textContent = `${item} from ${boutique} has been added to the prototype booking flow. Next MVP step: product page, cart, and checkout.`;
    document.getElementById('discover').scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function showPartnerMessage() {
    partnerMessage.textContent = 'Pilot onboarding flow ready: inventory upload, blackout dates, booking management, and earnings tracking would be the next dashboard modules.';
}

window.bookItem = bookItem;
window.showPartnerMessage = showPartnerMessage;
