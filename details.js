import { businesses } from './data.js';

document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const id = parseInt(urlParams.get('id'));

    const business = businesses.find(b => b.id === id);

    if (!business) {
        document.getElementById('details-view').innerHTML = '<div class="container" style="padding: 100px 0; text-align: center;"><h1>Business Not Found</h1><a href="index.html">Return to Home</a></div>';
        return;
    }

    // Populate Data
    document.getElementById('header-bg').style.backgroundImage = `url('${business.image}')`;
    document.getElementById('det-name').textContent = business.name;
    document.getElementById('det-tag').textContent = formatCategory(business.category);
    document.getElementById('det-desc').textContent = business.description;
    document.getElementById('det-rating').textContent = business.rating;
    document.getElementById('det-reviews').textContent = business.reviewsCount;
    document.getElementById('det-address').textContent = business.address;
    document.getElementById('det-phone').textContent = business.phone;
    document.getElementById('det-map').href = business.locationUrl;

    // Form Handling
    const feedbackForm = document.getElementById('feedback-form');
    feedbackForm.addEventListener('submit', (e) => {
        e.preventDefault();
        feedbackForm.style.display = 'none';
        document.getElementById('form-success').style.display = 'block';
    });
});

function formatCategory(cat) {
    return cat.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}
